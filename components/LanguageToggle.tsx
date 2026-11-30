"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LOCALES,
  LOCALE_LABELS,
  LOCALE_NAMES,
  LOCALE_COOKIE,
  type Locale,
} from "@/lib/locales";
import styles from "./LanguageToggle.module.css";

// Writing document.cookie is a browser side effect, not React state, so it
// lives outside the component.
function persistLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=31536000;samesite=lax`;
}

/* The language switch, in two forms.

   "menu" (the header on a wide screen): one short code, "DE". Pressed, the
   other three codes follow it in the same line, each with its language's
   own name as its accessible name. Disclosure pattern: a button with
   aria-expanded and the list it controls. Escape and a click outside close
   it; Escape hands focus back to the button.

   "row" (inside the phone menu): the four codes side by side as toggle
   buttons, each a 48px target.

   Choosing sets the cookie and re-renders the server tree (router.refresh),
   so every server component picks up the language without a reload. */
export default function LanguageToggle({
  current,
  label,
  variant = "menu",
}: {
  current: Locale;
  label: string;
  variant?: "menu" | "row";
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const choose = (locale: Locale) => {
    setOpen(false);
    if (locale === current) return;
    persistLocale(locale);
    router.refresh();
  };

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (variant === "row") {
    return (
      <div className={styles.row} role="group" aria-label={label}>
        {LOCALES.map((locale) => (
          <button
            key={locale}
            type="button"
            lang={locale}
            onClick={() => choose(locale)}
            aria-pressed={locale === current}
            aria-label={LOCALE_NAMES[locale]}
            className={styles.rowOpt}
          >
            {LOCALE_LABELS[locale]}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.menu} ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${LOCALE_NAMES[current]}`}
        onClick={() => setOpen((v) => !v)}
      >
        {LOCALE_LABELS[current]}
      </button>
      <ul id={listId} className={styles.list} hidden={!open}>
        {LOCALES.filter((locale) => locale !== current).map((locale) => (
          <li key={locale}>
            <button
              type="button"
              lang={locale}
              className={styles.opt}
              aria-label={LOCALE_NAMES[locale]}
              onClick={() => choose(locale)}
            >
              {LOCALE_LABELS[locale]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

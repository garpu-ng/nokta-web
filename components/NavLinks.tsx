"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageToggle from "@/components/LanguageToggle";
import type { Locale } from "@/lib/locales";
import styles from "./NavLinks.module.css";

/* The header's right-hand side: four pages and the language.

   Wide screens: the four words in one row, then the language code.
   Under 900px: one "Menü" button. It opens a panel in the flow of the
   page, directly under the header, with the four pages as 48px rows and
   the four languages beneath. It is a disclosure, not a dialog: nothing
   is covered, so focus is not trapped and the page does not lock. Escape
   or choosing a page closes it.

   The page the reader is on is red. That is the header's one red thing. */

type Item = { href: string; label: string };

function isActive(href: string, pathname: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function NavLinks({
  items,
  navLabel,
  menuLabel,
  closeLabel,
  languageLabel,
  locale,
}: {
  items: Item[];
  navLabel: string;
  menuLabel: string;
  closeLabel: string;
  languageLabel: string;
  locale: Locale;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (className: string) =>
    items.map(({ href, label }) => (
      <li key={href}>
        <Link
          href={href}
          className={className}
          aria-current={isActive(href, pathname) ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {label}
        </Link>
      </li>
    ));

  return (
    <>
      <div className={styles.wide}>
        <nav aria-label={navLabel}>
          <ul className={styles.list}>{links(styles.link)}</ul>
        </nav>
        <LanguageToggle current={locale} label={languageLabel} />
      </div>

      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls="nk-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? closeLabel : menuLabel}
      </button>

      <div id="nk-menu" className={styles.panel} hidden={!open}>
        <nav aria-label={navLabel}>
          <ul className={styles.panelList}>{links(styles.panelLink)}</ul>
        </nav>
        <LanguageToggle current={locale} label={languageLabel} variant="row" />
      </div>
    </>
  );
}

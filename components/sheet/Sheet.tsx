import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { getMediaSize } from "@/lib/mediaSizes";
import styles from "./Sheet.module.css";

/* The building blocks every rebuilt page is set from (docs/style.md).
   Five of them, all on the 12-column grid, all server components, none of
   them moving:

   PageHead   the page's one headline, a lead, at most one button
   Section    a part of the page, opened by a register line
   Rows       a list of lines: mark, title, text, split by hairlines
   WorkStrip  works side by side, each as wide as its proportion asks
   WorkPlates works one under another at size, caption beside each
   WorkIndex  every work as one line: number, title, kind, year, client
   Closing    the inquiry at the foot of a page

   No cards, no fields of colour, no shadows, no radius. */

/* ── PageHead ────────────────────────────────────────────────────────── */

export function PageHead({
  title,
  lead,
  body,
  action,
}: {
  title: string;
  lead?: string;
  body?: string;
  action?: { href: string; label: string };
}) {
  return (
    <header className={styles.head}>
      <h1 className={styles.title}>{title}</h1>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {body ? <p className={styles.body}>{body}</p> : null}
      {action ? (
        <Link href={action.href} className={styles.button}>
          {action.label}
        </Link>
      ) : null}
    </header>
  );
}

/* ── DetailHead: the head of one work or one print ─────────────────── */

export function DetailHead({
  back,
  counter,
  title,
  anno,
}: {
  back: { href: string; label: string };
  counter?: string;
  title: string;
  anno: string;
}) {
  return (
    <header className={styles.detail}>
      <div className={styles.detailRegister}>
        <Link href={back.href} className={styles.back}>
          ← {back.label}
        </Link>
        {counter ? <span className={styles.fact}>{counter}</span> : null}
      </div>
      <h1 className={styles.detailTitle}>{title}</h1>
      <p className={styles.detailAnno}>{anno}</p>
    </header>
  );
}

/* ── Section ─────────────────────────────────────────────────────────── */

export function Section({
  id,
  label,
  fact,
  near,
  children,
}: {
  id: string;
  label: string;
  /** A fact set at the right end of the register line, e.g. a count. */
  fact?: string;
  /** The shorter pause (64 instead of 104), for a part that belongs to the
      one before it. */
  near?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={near ? `${styles.section} ${styles.near}` : styles.section}
      aria-labelledby={id}
    >
      <div className={styles.register}>
        <h2 id={id} className={styles.label}>
          {label}
        </h2>
        {fact ? <span className={styles.fact}>{fact}</span> : null}
      </div>
      {children}
    </section>
  );
}

/* ── Rows ────────────────────────────────────────────────────────────── */

export type Row = {
  /** a number or letter in column 1 */
  mark?: string;
  title: string;
  text?: string;
  /** a small line of evidence under the text */
  note?: string;
};

export function Rows({ rows, ordered }: { rows: Row[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={styles.rows}>
      {rows.map((row, i) => (
        <li key={i} className={row.text ? styles.row : `${styles.row} ${styles.short}`}>
          {row.mark ? (
            <span className={styles.mark} aria-hidden="true">
              {row.mark}
            </span>
          ) : null}
          {row.text ? (
            <>
              <h3 className={styles.rowTitle}>{row.title}</h3>
              <div className={styles.rowText}>
                <p>{row.text}</p>
                {row.note ? <p className={styles.rowNote}>{row.note}</p> : null}
              </div>
            </>
          ) : (
            <span className={styles.rowTitle}>{row.title}</span>
          )}
        </li>
      ))}
    </List>
  );
}

/** Body copy set beside a Rows list, from column 2. */
export function Note({ children }: { children: ReactNode }) {
  return <p className={styles.note}>{children}</p>;
}

/* ── WorkStrip ───────────────────────────────────────────────────────── */

export type StripWork = {
  href: string;
  src: string;
  alt: string;
  title: string;
  meta: string;
  text?: string;
};

/** Works in rows of up to three. Within a row every image has the same
    height, so each is as wide as its own proportion: a square stands
    narrower than a landscape, and nothing is cropped. */
export function WorkStrip({ works, perRow = 3 }: { works: StripWork[]; perRow?: number }) {
  const rows: StripWork[][] = [];
  for (let i = 0; i < works.length; i += perRow) rows.push(works.slice(i, i + perRow));

  return (
    <div className={styles.strips}>
      {rows.map((row, r) => {
        const ratios = row.map((w) => {
          const { width, height } = getMediaSize(w.src);
          return width / height;
        });
        const sum = ratios.reduce((a, b) => a + b, 0);
        return (
          <ul key={r} className={styles.strip}>
            {row.map((work, i) => {
              const { width, height } = getMediaSize(work.src);
              const share = ratios[i] / sum;
              return (
                <li key={work.href} className={styles.stripItem} style={{ flexGrow: ratios[i] }}>
                  <Link href={work.href} className={styles.stripLink}>
                    <Image
                      src={work.src}
                      alt={work.alt}
                      width={width}
                      height={height}
                      sizes={`(max-width: 899px) calc(100vw - 32px), ${Math.ceil(share * 100)}vw`}
                      className={styles.image}
                    />
                    <span className={styles.stripTitle}>{work.title}</span>
                  </Link>
                  <span className={styles.stripMeta}>{work.meta}</span>
                  {work.text ? <span className={styles.stripText}>{work.text}</span> : null}
                </li>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
}

/* ── Feature: one work at size, caption beside it ────────────────────── */

export function Feature({ work }: { work: StripWork }) {
  const { width, height } = getMediaSize(work.src);
  return (
    <article className={styles.feature}>
      <Link href={work.href} className={styles.featureImage}>
        <Image
          src={work.src}
          alt={work.alt}
          width={width}
          height={height}
          sizes="(max-width: 899px) calc(100vw - 32px), 40vw"
          className={styles.image}
        />
      </Link>
      <div className={styles.featureCaption}>
        <h3 className={styles.featureTitle}>
          <Link href={work.href}>{work.title}</Link>
        </h3>
        <p className={styles.stripMeta}>{work.meta}</p>
        {work.text ? <p className={styles.featureText}>{work.text}</p> : null}
      </div>
    </article>
  );
}

/* ── WorkPlates and WorkIndex ──────────────────────────────────────── */

export type ListedWork = {
  href: string;
  title: string;
  src: string;
  alt: string;
  /** the annotation's parts, already translated */
  kind: string;
  year: string;
  client?: string;
  text?: string;
};

function metaLine(w: ListedWork): string {
  return [w.kind, w.year, w.client].filter(Boolean).join(" · ");
}

/** How many of the 12 columns an image takes, by its proportion:
    landscape 9, square 6, portrait 5. */
function span(src: string): number {
  const { width, height } = getMediaSize(src);
  const r = width / height;
  if (r >= 1.3) return 9;
  if (r >= 0.9) return 6;
  return 5;
}

/** Works at size, one under another. Each image takes the columns its
    proportion asks for and never grows taller than the screen; the caption
    starts two columns after it, at its foot. */
export function WorkPlates({ works }: { works: ListedWork[] }) {
  return (
    <div className={styles.plates}>
      {works.map((work) => {
        const { width, height } = getMediaSize(work.src);
        const cols = span(work.src);
        return (
          <article
            key={work.href}
            className={styles.plate}
            style={{ "--span": cols, "--ratio": width / height } as CSSProperties}
          >
            <Link href={work.href} className={styles.plateImage}>
              <Image
                src={work.src}
                alt={work.alt}
                width={width}
                height={height}
                sizes={`(max-width: 899px) calc(100vw - 32px), ${Math.round((cols / 12) * 100)}vw`}
                className={styles.image}
              />
            </Link>
            <div className={styles.plateCaption}>
              <h3 className={styles.featureTitle}>
                <Link href={work.href}>{work.title}</Link>
              </h3>
              <p className={styles.stripMeta}>{metaLine(work)}</p>
              {work.text ? <p className={styles.featureText}>{work.text}</p> : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** Every work as one line of an index; the whole line is the link. */
export function WorkIndex({ works, labelledBy }: { works: ListedWork[]; labelledBy: string }) {
  return (
    <ol className={styles.index} aria-labelledby={labelledBy}>
      {works.map((work, i) => (
        <li key={work.href}>
          <Link href={work.href} className={styles.indexRow}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.indexTitle}>{work.title}</span>
            <span className={styles.indexKind}>{work.kind}</span>
            <span className={styles.indexYear}>{work.year}</span>
            <span className={styles.indexClient}>{work.client ?? ""}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/* ── Closing ─────────────────────────────────────────────────────────── */

export function Closing({
  id,
  title,
  note,
  action,
}: {
  id: string;
  title: string;
  note?: string;
  action: { href: string; label: string };
}) {
  return (
    <section className={styles.closing} aria-labelledby={id}>
      <h2 id={id} className={styles.closingTitle}>
        {title}
      </h2>
      {note ? <p className={styles.closingNote}>{note}</p> : null}
      <div className={styles.actions}>
        <Link href={action.href} className={styles.button}>
          {action.label}
        </Link>
        <a href="mailto:hallo@nokta-studio.de" className={styles.mail}>
          hallo@nokta-studio.de
        </a>
      </div>
    </section>
  );
}

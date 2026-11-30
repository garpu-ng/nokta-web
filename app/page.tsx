import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section, WorkIndex, WorkPlates } from "@/components/sheet/Sheet";
import { annotationLine, workAnnotation } from "@/components/work/WorkAnno";
import { listedWork } from "@/components/work/listed";
import { getLocale, getT, type Translate } from "@/lib/i18n";
import { thumbAlt } from "@/lib/alt";
import { getMediaSize } from "@/lib/mediaSizes";
import { socialMetadata } from "@/lib/socialMeta";
import { WORKS, getWork, type Work } from "@/lib/works";
import styles from "./page.module.css";

/* The homepage. Layout described in words first: docs/layout-start.md.

   Three questions, in the order a reader from an acquisition mail asks
   them: what does nokta do (one sentence, one way to ask), what does it
   look like (three works at size, then the index of all of them), how do I
   start (the three services, the pages for each kind of client, the
   inquiry). No animation: every image is the work itself. */

/* The image the first screen stands on. teahouse's wall thumbnail is a
   square crop; plate.jpg is the first image of the project at its own
   proportion. */
const HERO = { slug: "teahouse", src: "/projects/teahouse/plate.jpg" };

/* The three works shown at size, in this order. An editorial decision, so
   named rather than derived; a renamed slug fails the build here. */
const FEATURED = ["beatbuilding", "abschlussbericht-ki-kommission", "sanktgores"];

/* The three services and where each one leads. Same targets as before the
   redesign: the visualisation page, the institutions page (which carries
   the editorial work), and the inquiry with CAD preselected. */
const SERVICES = [
  { i: 0, href: "/3d-visualisierung" },
  { i: 1, href: "/fuer-institutionen" },
  { i: 2, href: "/kontakt?kind=cad" },
];

const AUDIENCES = [
  { href: "/bautraeger", key: "home.hero.forBt" },
  { href: "/architekturbueros", key: "home.hero.forArch" },
  { href: "/fuer-institutionen", key: "home.hero.forInst" },
];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.home.title");
  const description = t("meta.home.desc");
  return {
    title,
    description,
    alternates: { canonical: "/" },
    ...socialMetadata({ title, description, locale, path: "/" }),
  };
}

function mustGet(slug: string): Work {
  const work = getWork(slug);
  if (!work) throw new Error(`app/page.tsx: no work "${slug}" in lib/works.ts`);
  return work;
}

function annotation(work: Work, t: Translate): string {
  return annotationLine(workAnnotation(work, t));
}

/** A work's own line, where the studio has written one. The dictionary
    answers an unknown key with the key itself (lib/i18n.ts). */
function description(work: Work, t: Translate): string | undefined {
  for (const key of [`projects.desc.${work.slug}`, `home.work.${work.slug}.text`]) {
    const line = t(key);
    if (line !== key) return line;
  }
  return undefined;
}

export default async function HomePage() {
  const t = await getT();
  const hero = mustGet(HERO.slug);
  const heroSize = getMediaSize(HERO.src);
  const featured = FEATURED.map(mustGet);

  return (
    <main className={styles.page}>
      {/* ── 1 · What nokta does ─────────────────────────────────────────
          One sentence, one line under it, one way on. The image beside it
          is a real rendering at its own proportion, and the page's LCP:
          preloaded, sized, never cropped. */}
      <section className={styles.hero} aria-labelledby="nk-home-title">
        <div className={styles.heroText}>
          <h1 id="nk-home-title" className={styles.title}>
            {t("home.hero.title")}
          </h1>
          <p className={styles.sub}>{t("home.hero.sub")}</p>
          <Link href="/kontakt" className={styles.button}>
            {t("home.hero.ctaContact")}
          </Link>
        </div>
        <figure className={styles.heroFigure}>
          <Link href={`/arbeiten/${hero.slug}`} className={styles.imageLink}>
            <Image
              src={HERO.src}
              alt={thumbAlt(hero, t)}
              width={heroSize.width}
              height={heroSize.height}
              sizes="(max-width: 899px) calc(100vw - 32px), (max-width: 1440px) 56vw, 800px"
              preload
              className={styles.image}
            />
          </Link>
          <figcaption className={styles.caption}>
            <span className={styles.captionTitle}>{hero.title}</span>
            <span>{annotation(hero, t)}</span>
          </figcaption>
        </figure>
      </section>

      {/* ── 2 · The work ────────────────────────────────────────────────
          Three works at size, then every work as one line of an index. The
          same blocks /arbeiten is set from (components/sheet). */}
      <Section id="nk-home-works" label={t("home.selected")}>
        <WorkPlates
          works={featured.map((work) => ({ ...listedWork(work, t), text: description(work, t) }))}
        />
      </Section>

      <Section
        id="nk-home-index"
        label={t("work.back")}
        fact={t("home.index.count").replace("{count}", String(WORKS.length))}
        near
      >
        <WorkIndex works={WORKS.map((work) => listedWork(work, t))} labelledBy="nk-home-index" />
      </Section>

      {/* ── 3 · Services ────────────────────────────────────────────────
          Three lines, no fields of colour. Then the pages written for each
          kind of client: their place now, instead of the first screen. */}
      <section className={`${styles.section} ${styles.near}`} aria-labelledby="nk-home-services">
        <div className={styles.head}>
          <h2 id="nk-home-services" className={styles.label}>
            {t("home.services.aria")}
          </h2>
        </div>
        <ul className={styles.services}>
          {SERVICES.map(({ i, href }) => (
            <li key={href}>
              <Link href={href} className={styles.service}>
                <span className={styles.num} aria-hidden="true">
                  {"abc"[i]}
                </span>
                <span className={styles.serviceTitle}>{t(`home.svc.${i}.title`)}</span>
                <span className={styles.serviceText}>{t(`home.svc.${i}.short`)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <nav className={styles.audiences} aria-label={t("home.hero.forAria")}>
          <span className={styles.audiencesLabel}>{t("home.hero.forAria")}</span>
          {AUDIENCES.map(({ href, key }) => (
            <Link key={href} href={href} className={styles.audience}>
              {t(key)}
            </Link>
          ))}
        </nav>
      </section>

      {/* ── 4 · The inquiry ─────────────────────────────────────────────
          The same one button as the first screen, and the address. */}
      <section className={styles.contact} aria-labelledby="nk-home-contact">
        <h2 id="nk-home-contact" className={styles.contactTitle}>
          {t("home.contact.title")}
        </h2>
        <p className={styles.contactText}>{t("home.contact.body")}</p>
        <div className={styles.contactActions}>
          <Link href="/kontakt" className={styles.button}>
            {t("home.hero.ctaContact")}
          </Link>
          <a href="mailto:hallo@nokta-studio.de" className={styles.mail}>
            hallo@nokta-studio.de
          </a>
        </div>
      </section>
    </main>
  );
}

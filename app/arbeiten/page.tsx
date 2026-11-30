import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Section, WorkIndex, WorkPlates, type ListedWork } from "@/components/sheet/Sheet";
import { listedPrint, listedWork } from "@/components/work/listed";
import { getLocale, getT } from "@/lib/i18n";
import { PRINTS } from "@/lib/prints";
import { socialMetadata } from "@/lib/socialMeta";
import { WORKS, isWorkKind, type Work, type WorkKind } from "@/lib/works";
import styles from "./page.module.css";

/* /arbeiten: every work, twice. First as an index, one line each, so the
   whole body of work can be read in one screen. Then each work at size,
   one under another, with the same caption its own page carries.

   Architecture leads: the six renderings in a fixed order, then the other
   work in the order lib/works.ts keeps, then the shop prints.

   ?kind= narrows both to one material, on the server: the filter is a row
   of links, so it works without JavaScript and every view has its own URL.
   A missing or unknown kind shows everything. */

const KIND_ORDER: WorkKind[] = ["rendering", "editorial", "study", "cad", "manual"];

const RENDERING_FIRST = [
  "sanktgores",
  "beatbuilding",
  "binome",
  "velostation",
  "teahouse",
  "ipehouse",
] as const;

function orderedWorks(): Work[] {
  const lead: Work[] = [];
  for (const slug of RENDERING_FIRST) {
    const work = WORKS.find((item) => item.slug === slug);
    if (!work) throw new Error(`arbeiten: no work "${slug}"`);
    lead.push(work);
  }
  const leadSlugs = new Set<string>(RENDERING_FIRST);
  return [...lead, ...WORKS.filter((work) => !leadSlugs.has(work.slug))];
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.arbeiten.title");
  const description = t("meta.arbeiten.desc");
  return {
    title,
    description,
    alternates: { canonical: "/arbeiten" },
    ...socialMetadata({ title, description, locale, path: "/arbeiten" }),
  };
}

export default async function ArbeitenPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [t, params] = await Promise.all([getT(), searchParams]);

  const all: { kind: WorkKind; item: ListedWork }[] = [
    ...orderedWorks().map((work) => ({ kind: work.kind, item: listedWork(work, t) })),
    ...PRINTS.map((print) => ({ kind: "cad" as WorkKind, item: listedPrint(print, t) })),
  ];
  const kinds = KIND_ORDER.filter((kind) => all.some((w) => w.kind === kind));
  const requested = params.kind;
  const current = isWorkKind(requested) && kinds.includes(requested) ? requested : undefined;
  const shown = all.filter((w) => !current || w.kind === current).map((w) => w.item);
  const count = t("home.index.count").replace("{count}", String(shown.length));

  return (
    <main>
      <PageHead title={t("home.wall.label")} lead={t("arbeiten.intro")} />

      <nav className={styles.filter} aria-label={t("home.wall.aria")}>
        <Link
          href="/arbeiten"
          className={styles.filterLink}
          aria-current={current ? undefined : "page"}
          scroll={false}
        >
          {t("arbeiten.filter.all")} <span className={styles.n}>{all.length}</span>
        </Link>
        {kinds.map((kind) => (
          <Link
            key={kind}
            href={`/arbeiten?kind=${kind}`}
            className={styles.filterLink}
            aria-current={current === kind ? "page" : undefined}
            scroll={false}
          >
            {t(`work.kind.${kind}`)}{" "}
            <span className={styles.n}>{all.filter((w) => w.kind === kind).length}</span>
          </Link>
        ))}
      </nav>

      <Section id="nk-arbeiten-index" label={t("work.back")} fact={count} near>
        <WorkIndex works={shown} labelledBy="nk-arbeiten-index" />
      </Section>

      <Section id="nk-arbeiten-plates" label={t("home.wall.label")}>
        <WorkPlates works={shown} />
      </Section>
    </main>
  );
}

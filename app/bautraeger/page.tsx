import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { Closing, Note, PageHead, Rows, Section, WorkStrip } from "@/components/sheet/Sheet";
import { annotationLine, workAnnotation } from "@/components/work/WorkAnno";
import { getLocale, getT } from "@/lib/i18n";
import { serviceJsonLd, titleWithoutSite } from "@/lib/jsonld";
import { thumbAlt } from "@/lib/alt";
import { socialMetadata } from "@/lib/socialMeta";
import { getWork } from "@/lib/works";

/* /bautraeger: where the acquisition letters to developers land
   (/fuer-bautraeger 308s here). In the sitemap, and indexable.

   In the order the reader asks: what they get (head), what it looks like
   (three housing renderings), the services, how a job runs, what we need,
   how to ask. The sample-image offer stands in the closing note, without
   a price. Nothing here names a price, a deadline, a client or a city. */

const PATH = "/bautraeger";
const CTA = "/kontakt?kind=visualisierung";

const SERVICES = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const;
const STEPS = [0, 1, 2, 3] as const;
const NEEDS = [0, 1, 2, 3, 4] as const;

/* Housing renderings from lib/works.ts. A slug that is not there is
   skipped. */
const HOUSING = ["sanktgores", "beatbuilding", "binome"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.bautraeger.title");
  const description = t("meta.bautraeger.desc");
  return {
    title,
    description,
    alternates: { canonical: PATH },
    robots: { index: true, follow: true },
    ...socialMetadata({ title, description, locale, path: PATH }),
  };
}

export default async function BautraegerPage() {
  const t = await getT();
  const locale = await getLocale();
  const works = HOUSING.flatMap((slug) => {
    const work = getWork(slug);
    return work
      ? [
          {
            href: `/arbeiten/${work.slug}`,
            src: work.thumb,
            alt: thumbAlt(work, t),
            title: work.title,
            meta: annotationLine(workAnnotation(work, t)),
          },
        ]
      : [];
  });

  return (
    <main>
      <JsonLd
        data={serviceJsonLd({
          path: PATH,
          name: t("bautraeger.heading"),
          description: t("meta.bautraeger.desc"),
          serviceType: titleWithoutSite(t("meta.bautraeger.title")),
          inLanguage: locale,
        })}
      />

      <PageHead
        title={t("bautraeger.heading")}
        lead={t("bautraeger.lede")}
        action={{ href: CTA, label: t("bt.cta.button") }}
      />

      <Section id="nk-bt-work" label={t("viz.work.label")}>
        <WorkStrip works={works} />
      </Section>

      <Section id="nk-bt-svc" label={t("bautraeger.services")}>
        <Rows
          rows={SERVICES.map((i) => ({
            title: t(`bautraeger.svc.${i}.title`),
            text: t(`bautraeger.svc.${i}.text`),
          }))}
        />
      </Section>

      <Section id="nk-bt-steps" label={t("bautraeger.steps")} near>
        <Rows
          ordered
          rows={STEPS.map((i) => ({
            mark: String(i + 1).padStart(2, "0"),
            title: t(`viz.step.${i}.title`),
            text: t(`bautraeger.step.${i}`),
          }))}
        />
      </Section>

      <Section id="nk-bt-needs" label={t("bt.needs.label")} near>
        <Note>{t("bt.needs.text")}</Note>
        <Rows rows={NEEDS.map((i) => ({ title: t(`bt.need.${i}`) }))} />
      </Section>

      <Closing
        id="nk-bt-cta"
        title={t("bt.cta.text")}
        note={t("bt.cta.note")}
        action={{ href: CTA, label: t("bt.cta.button") }}
      />
    </main>
  );
}

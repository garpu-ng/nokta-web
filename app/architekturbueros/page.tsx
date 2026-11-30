import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { Closing, PageHead, Rows, Section, WorkStrip } from "@/components/sheet/Sheet";
import { annotationLine, workAnnotation } from "@/components/work/WorkAnno";
import { getLocale, getT } from "@/lib/i18n";
import { serviceJsonLd, titleWithoutSite } from "@/lib/jsonld";
import { thumbAlt } from "@/lib/alt";
import { socialMetadata } from "@/lib/socialMeta";
import { getWork } from "@/lib/works";

/* /architekturbueros: where the acquisition letters to architecture firms
   land. In the sitemap, and indexable.

   Head, three renderings, what the studio does for an office (the five
   image services the visualisation page names, then four more with a line
   each), how a job runs, the inquiry with the sample-image offer. Nothing
   here names a price, a deadline, a client or a city. */

const PATH = "/architekturbueros";
const CTA = "/kontakt?kind=visualisierung";

const SERVICES = [0, 1, 2, 3, 4] as const;
const MORE = [0, 1, 2, 3] as const;
const STEPS = [0, 1, 2, 3] as const;

const HOUSES = ["beatbuilding", "binome", "ipehouse"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.architekturbueros.title");
  const description = t("meta.architekturbueros.desc");
  return {
    title,
    description,
    alternates: { canonical: PATH },
    robots: { index: true, follow: true },
    ...socialMetadata({ title, description, locale, path: PATH }),
  };
}

export default async function ArchitekturbuerosPage() {
  const t = await getT();
  const locale = await getLocale();
  const works = HOUSES.flatMap((slug) => {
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
          name: t("architekturbueros.heading"),
          description: t("meta.architekturbueros.desc"),
          serviceType: titleWithoutSite(t("meta.architekturbueros.title")),
          inLanguage: locale,
        })}
      />

      <PageHead
        title={t("architekturbueros.heading")}
        lead={t("architekturbueros.lede")}
        action={{ href: CTA, label: t("bt.cta.button") }}
      />

      <Section id="nk-arch-work" label={t("viz.work.label")}>
        <WorkStrip works={works} />
      </Section>

      <Section id="nk-arch-svc" label={t("architekturbueros.services")}>
        <Rows
          rows={[
            ...SERVICES.map((i) => ({ title: t(`viz.svc.${i}`) })),
            ...MORE.map((i) => ({
              title: t(`architekturbueros.more.${i}.title`),
              text: t(`architekturbueros.more.${i}.text`),
            })),
          ]}
        />
      </Section>

      <Section id="nk-arch-steps" label={t("architekturbueros.steps")} near>
        <Rows
          ordered
          rows={STEPS.map((i) => ({
            mark: String(i + 1).padStart(2, "0"),
            title: t(`viz.step.${i}.title`),
            text: t(`architekturbueros.step.${i}`),
          }))}
        />
      </Section>

      <Closing
        id="nk-arch-cta"
        title={t("architekturbueros.cta.text")}
        note={t("bt.cta.note")}
        action={{ href: CTA, label: t("bt.cta.button") }}
      />
    </main>
  );
}

import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { Closing, PageHead, Rows, Section, WorkStrip } from "@/components/sheet/Sheet";
import { annotationLine, workAnnotation } from "@/components/work/WorkAnno";
import { getLocale, getT } from "@/lib/i18n";
import { faqPageJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { thumbAlt } from "@/lib/alt";
import { socialMetadata } from "@/lib/socialMeta";
import { WORKS } from "@/lib/works";

/* /3d-visualisierung: the one page that states the visualisation service in
   words, so a search for "3D-Visualisierung NRW" has a page that answers it.
   Behind "Leistungen" in the header.

   Head, every rendering, what the service covers, what it is for, how a job
   runs, the questions people ask (also as FAQPage JSON-LD), the inquiry.
   No prices, no delivery times and no tools are named. */

const PATH = "/3d-visualisierung";
const CTA = "/kontakt?kind=visualisierung";

const USES = [0, 1, 2];
const STEPS = [0, 1, 2, 3];
const SERVICES = [0, 1, 2, 3, 4];
const FAQ = [0, 1, 2, 3];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.viz.title");
  const description = t("meta.viz.desc");
  return {
    title,
    description,
    alternates: { canonical: PATH },
    ...socialMetadata({ title, description, locale, path: PATH }),
  };
}

export default async function VisualisierungPage() {
  const t = await getT();
  const locale = await getLocale();
  const faq = FAQ.map((i) => ({ q: t(`viz.faq.${i}.q`), a: t(`viz.faq.${i}.a`) }));
  const renderings = WORKS.filter((w) => w.kind === "rendering").map((work) => ({
    href: `/arbeiten/${work.slug}`,
    src: work.thumb,
    alt: thumbAlt(work, t),
    title: work.title,
    meta: annotationLine(workAnnotation(work, t)),
  }));

  return (
    <main>
      <JsonLd
        data={serviceJsonLd({
          path: PATH,
          name: t("viz.heading"),
          description: t("meta.viz.desc"),
          serviceType: t("viz.heading"),
          inLanguage: locale,
        })}
      />
      <JsonLd data={faqPageJsonLd(PATH, faq, locale)} />

      <PageHead
        title={t("viz.heading")}
        lead={t("viz.claim")}
        body={t("viz.lead")}
        action={{ href: CTA, label: t("viz.cta.button") }}
      />

      <Section
        id="nk-viz-work"
        label={t("viz.work.label")}
        fact={String(renderings.length)}
      >
        <WorkStrip works={renderings} />
      </Section>

      <Section id="nk-viz-svc" label={t("viz.services.label")}>
        <Rows rows={SERVICES.map((i) => ({ title: t(`viz.svc.${i}`) }))} />
      </Section>

      <Section id="nk-viz-use" label={t("viz.use.label")} near>
        <Rows
          rows={USES.map((i) => ({
            title: t(`viz.use.${i}.title`),
            text: t(`viz.use.${i}.text`),
          }))}
        />
      </Section>

      <Section id="nk-viz-steps" label={t("viz.steps.label")} near>
        <Rows
          ordered
          rows={STEPS.map((i) => ({
            mark: String(i + 1).padStart(2, "0"),
            title: t(`viz.step.${i}.title`),
            text: t(`viz.step.${i}.text`),
          }))}
        />
      </Section>

      <Section id="nk-viz-faq" label={t("viz.faq.label")} near>
        <Rows rows={faq.map(({ q, a }) => ({ title: q, text: a }))} />
      </Section>

      <Closing
        id="nk-viz-cta"
        title={t("viz.cta.text")}
        action={{ href: CTA, label: t("viz.cta.button") }}
      />
    </main>
  );
}

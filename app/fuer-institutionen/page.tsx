import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { Closing, Feature, PageHead, Rows, Section } from "@/components/sheet/Sheet";
import { annotationLine, workAnnotation } from "@/components/work/WorkAnno";
import { getLocale, getT } from "@/lib/i18n";
import { serviceJsonLd, titleWithoutSite } from "@/lib/jsonld";
import { thumbAlt } from "@/lib/alt";
import { socialMetadata } from "@/lib/socialMeta";
import { getWork } from "@/lib/works";

/* /fuer-institutionen: the page the editorial letters point at. Ministries,
   commissions, foundations and associations that publish reports. It shows
   the one editorial commission there is (the final report of the
   KI-Kommission at the BMWE), says what the studio takes over and how a job
   runs.

   No price, no payment terms and no schedule are stated. Nothing is
   claimed that the studio has not delivered. */

const PATH = "/fuer-institutionen";
const CTA = "/kontakt?kind=editorial";
const REF = "abschlussbericht-ki-kommission";

const SCOPE = [0, 1, 2, 3];
const STEPS = [0, 1, 2, 3];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.inst.title");
  const description = t("meta.inst.desc");
  return {
    title,
    description,
    alternates: { canonical: PATH },
    ...socialMetadata({ title, description, locale, path: PATH }),
  };
}

export default async function InstitutionenPage() {
  const t = await getT();
  const locale = await getLocale();
  const ref = getWork(REF);
  if (!ref) throw new Error(`app/fuer-institutionen: no work "${REF}" in lib/works.ts`);

  return (
    <main>
      <JsonLd
        data={serviceJsonLd({
          path: PATH,
          name: t("inst.heading"),
          description: t("meta.inst.desc"),
          serviceType: titleWithoutSite(t("meta.inst.title")),
          inLanguage: locale,
        })}
      />

      <PageHead
        title={t("inst.claim")}
        lead={t("inst.lead")}
        action={{ href: CTA, label: t("inst.cta.button") }}
      />

      <Section id="nk-inst-ref" label={t("inst.ref.label")}>
        <Feature
          work={{
            href: `/arbeiten/${ref.slug}`,
            src: ref.thumb,
            alt: thumbAlt(ref, t),
            title: ref.title,
            meta: annotationLine(workAnnotation(ref, t)),
            text: t("inst.ref.text"),
          }}
        />
      </Section>

      <Section id="nk-inst-scope" label={t("inst.scope.label")}>
        <Rows
          rows={SCOPE.map((i) => ({
            title: t(`inst.scope.${i}.title`),
            text: t(`inst.scope.${i}.text`),
          }))}
        />
      </Section>

      <Section id="nk-inst-steps" label={t("inst.steps.label")} near>
        <Rows
          ordered
          rows={STEPS.map((i) => ({
            mark: String(i + 1).padStart(2, "0"),
            title: t(`inst.step.${i}.title`),
            text: t(`inst.step.${i}.text`),
          }))}
        />
      </Section>

      <Closing
        id="nk-inst-cta"
        title={t("inst.cta.text")}
        note={t("inst.cta.note")}
        action={{ href: CTA, label: t("inst.cta.button") }}
      />
    </main>
  );
}

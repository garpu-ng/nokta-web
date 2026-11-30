import type { Metadata } from "next";
import { getLocale, getT } from "@/lib/i18n";
import { socialMetadata } from "@/lib/socialMeta";

/* /impressum: only what § 5 DDG asks for: name, an address for service,
   and a fast electronic way to reach the studio (the e-mail). Kept as
   short as the law allows, on Kaan's instruction of 30.11.2026.

   Left out on purpose: the contact-form line (the e-mail is the fast
   contact), "Verantwortlich nach § 18 Abs. 2 MStV" (applies to
   journalistic-editorial offers, which this site is not), and the
   consumer-dispute line (§ 36 VSBG asks it only of businesses with more
   than ten employees). The old keys stay in messages/, unused.

   Copy from messages (impressum.*), German fallback per key. Outside
   German a note says the German version is binding (legal.binding). */

const PATH = "/impressum";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.impressum.title");
  const description = t("meta.impressum.desc");
  return {
    title,
    description,
    alternates: { canonical: PATH },
    ...socialMetadata({ title, description, locale, path: PATH }),
  };
}

export default async function ImpressumPage() {
  const t = await getT();
  const locale = await getLocale();
  return (
    <main className="wa-page">
      <h1>{t("impressum.heading")}</h1>

      {locale !== "de" && <p>{t("legal.binding")}</p>}

      <p>{t("impressum.basis")}</p>

      <p>
        Kaan Özden, nokta studio
        <br />
        Messerstraße 31
        <br />
        42657 Solingen
        <br />
        {t("impressum.country")}
      </p>

      <p>
        {t("impressum.contact.email")}
        {/* Japanese runs label and address together without a space. */}
        {locale === "ja" ? "" : " "}
        <a href="mailto:hallo@nokta-studio.de">hallo@nokta-studio.de</a>
      </p>
    </main>
  );
}

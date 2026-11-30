import type { Metadata } from "next";
import InquiryForm from "@/components/kontakt/InquiryForm";
import { PageHead } from "@/components/sheet/Sheet";
import { getLocale, getT } from "@/lib/i18n";
import { socialMetadata } from "@/lib/socialMeta";
import styles from "./page.module.css";

/* The page the site is for: the inquiry form is the site's only
   conversion path. Head, then the form on columns 1 to 7 and the direct
   address beside it from column 9, for anyone who would rather write from
   their own mail client. No plate, no red disc: the form is the page.
   The form's logic (and app/api/kontakt/route.ts) is unchanged; locally
   the route answers 503 without KONTAKT_SMTP_PASS, by design. */

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.kontakt.title");
  const description = t("meta.kontakt.desc");
  // As on /studio: its own canonical, and its own social block rather than the
  // root layout's, which shared this page under the site's title.
  return {
    title,
    description,
    alternates: { canonical: "/kontakt" },
    ...socialMetadata({ title, description, locale, path: "/kontakt" }),
  };
}

/** The kinds the form offers, in the order the route validates them and
    kontakt.form.kind.0–3 labels them. */
const KINDS = ["visualisierung", "editorial", "druck", "cad"];

export default async function KontaktPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const t = await getT();
  const locale = await getLocale();
  // ?kind= preselects a chip (the home page's CAD door lands here with "cad").
  // Anything else leaves the form on its first kind.
  const requested = (await searchParams).kind;
  const initialKind =
    typeof requested === "string" && KINDS.includes(requested) ? requested : undefined;

  return (
    <main>
      <PageHead title={t("kontakt.heading")} lead={t("kontakt.intro")} />

      <div className={styles.body}>
        <InquiryForm
          initialKind={initialKind}
          locale={locale}
          copy={{
            step1: t("kontakt.form.step1"),
            step2: t("kontakt.form.step2"),
            step3: t("kontakt.form.step3"),
            // The id is what the route validates; the label is what the
            // reader reads. Order matches kontakt.form.kind.0–3.
            kinds: KINDS.map((id, i) => ({
              id,
              label: t(`kontakt.form.kind.${i}`),
            })),
            name: t("kontakt.form.name"),
            email: t("kontakt.form.email"),
            messageLabel: t("kontakt.form.messageLabel"),
            message: t("kontakt.form.message"),
            files: {
              label: t("kontakt.form.files.label"),
              choose: t("kontakt.form.files.choose"),
              hint: t("kontakt.form.files.hint"),
              remove: t("kontakt.form.files.remove"),
              total: t("kontakt.form.files.total"),
              refused: t("kontakt.form.files.refused"),
              errorType: t("kontakt.form.files.error.type"),
              errorEmpty: t("kontakt.form.files.error.empty"),
              errorCount: t("kontakt.form.files.error.count"),
              errorSize: t("kontakt.form.files.error.size"),
              errorServer: t("kontakt.form.files.error.server"),
            },
            privacy: t("kontakt.form.privacy"),
            privacyLink: t("kontakt.form.privacy.link"),
            privacyAfter: t("kontakt.form.privacy.after"),
            submit: t("kontakt.form.submit"),
            sending: t("kontakt.form.sending"),
            sla: t("kontakt.form.sla"),
            doneTitle: t("kontakt.form.done.title"),
            doneBody: t("kontakt.form.done.body"),
            again: t("kontakt.form.again"),
            error: t("kontakt.form.error"),
            errorFields: t("kontakt.form.error.fields"),
            errorBusy: t("kontakt.form.error.busy"),
            fallback: t("kontakt.form.nojs"),
          }}
        />

        <aside className={styles.rail}>
          <p className={styles.railLabel}>{t("kontakt.direct")}</p>
          <a href="mailto:hallo@nokta-studio.de" className={styles.railMail}>
            hallo@nokta-studio.de
          </a>
          <p className={styles.address}>
            nokta Studio
            <br />
            {t("kontakt.addr.region")}
          </p>
        </aside>
      </div>
    </main>
  );
}

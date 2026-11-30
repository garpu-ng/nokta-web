import type { Metadata } from "next";
import Image from "next/image";
import { Closing, PageHead, Rows, Section } from "@/components/sheet/Sheet";
import { getLocale, getT } from "@/lib/i18n";
import { getMediaSize } from "@/lib/mediaSizes";
import { socialMetadata } from "@/lib/socialMeta";
import styles from "./page.module.css";

/* /studio: who the studio is, what it delivers, how to reach it.

   Head (the first paragraph as the lead, the other two under it), the three
   of us as rows (drawn portrait, name, role), the four services as rows
   (two carry a line of evidence from the KI report), the inquiry.

   The film of the motto and the hover reveal of the portraits are gone:
   motion here showed nothing about the work (docs/style.md). The film's
   page still lives at /film/nokta-film.html. */

type Member = { name: string; role: string; src: string };

const TEAM: Member[] = [
  { name: "Kaan", role: "studio.role.kaan", src: "/team/kaan.png" },
  { name: "Mohammed", role: "studio.role.mohammed", src: "/team/mohammed.png" },
  { name: "Mert", role: "studio.role.mert", src: "/team/mert.png" },
];

/* The two services the KI report proves carry a line of evidence. */
const EVIDENCE = new Set([1, 2]);

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.studio.title");
  const description = t("meta.studio.desc");
  return {
    title,
    description,
    alternates: { canonical: "/studio" },
    ...socialMetadata({ title, description, locale, path: "/studio" }),
  };
}

export default async function StudioPage() {
  const t = await getT();

  return (
    <main>
      <PageHead title={t("studio.heading")} lead={t("studio.p1")} />

      <div className={styles.text}>
        <p>{t("studio.p2")}</p>
        <p>{t("studio.p3")}</p>
      </div>

      <Section id="nk-team" label={t("studio.team")}>
        <ul className={styles.team}>
          {TEAM.map((member) => {
            const { width, height } = getMediaSize(member.src);
            return (
              <li key={member.name} className={styles.member}>
                {/* Decorative: the name and role are the text beside it. */}
                <Image
                  src={member.src}
                  alt=""
                  width={width}
                  height={height}
                  sizes="(max-width: 899px) 96px, 15vw"
                  className={styles.portrait}
                />
                <p className={styles.name}>{member.name}</p>
                <p className={styles.role}>{t(member.role)}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="nk-leistungen" label={t("nokta.index.label")}>
        <Rows
          rows={[0, 1, 2, 3].map((i) => ({
            mark: String(i + 1).padStart(2, "0"),
            title: t(`nokta.svc.${i}.title`),
            text: t(`nokta.svc.${i}.text`),
            note: EVIDENCE.has(i) ? t(`nokta.svc.${i}.evidence`) : undefined,
          }))}
        />
      </Section>

      <Closing
        id="nk-studio-cta"
        title={t("studio.cta")}
        action={{ href: "/kontakt", label: t("studio.ctaWrite") }}
      />
    </main>
  );
}

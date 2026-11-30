import Link from "next/link";
import { getT } from "@/lib/i18n";
import MotionToggle from "@/components/MotionToggle";
import Wordmark from "@/components/Wordmark";
import styles from "./Footer.module.css";

/* Global footer. A hairline, then two blocks on the 12-column grid: the
   studio and its address from column 1, the pages as one running line from
   column 7. Under them a line with the copyright, the two legal pages and
   the motion switch.

   No column headings: the reader knows a list of page names when they see
   one. The motion switch lives here, not in the header, while some pages
   still move. It goes when the last one stops. */
export default async function Footer() {
  const t = await getT();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href="/" className={styles.markLink} aria-label={t("aria.home")}>
            <Wordmark className={styles.markLogo} />
          </Link>
          <p className={styles.tag}>
            {t("footer.tag1")} {t("studio.motto")}
          </p>
          <a href="mailto:hallo@nokta-studio.de" className={styles.email}>
            hallo@nokta-studio.de
          </a>
        </div>

        <nav className={styles.pages} aria-label={t("footer.col.seiten")}>
          <ul className={styles.list}>
            <li><Link href="/arbeiten" className={styles.link}>{t("footer.link.arbeiten")}</Link></li>
            <li><Link href="/3d-visualisierung" className={styles.link}>{t("footer.link.viz")}</Link></li>
            <li><Link href="/bautraeger" className={styles.link}>{t("footer.link.bt")}</Link></li>
            <li><Link href="/architekturbueros" className={styles.link}>{t("footer.link.arch")}</Link></li>
            <li><Link href="/fuer-institutionen" className={styles.link}>{t("footer.link.inst")}</Link></li>
            <li><Link href="/studio" className={styles.link}>{t("footer.link.studio")}</Link></li>
            <li><Link href="/shop" className={styles.link}>{t("footer.link.shop")}</Link></li>
            <li><Link href="/kontakt" className={styles.link}>{t("footer.link.kontakt")}</Link></li>
          </ul>
        </nav>
      </div>

      <div className={styles.bottom}>
        <nav className={styles.legal} aria-label={t("footer.col.rechtliches")}>
          <span>© 2026 nokta · NRW</span>
          <Link href="/impressum" className={styles.small}>{t("footer.link.impressum")}</Link>
          <Link href="/datenschutz" className={styles.small}>{t("footer.link.datenschutz")}</Link>
        </nav>
        <MotionToggle label={t("motion.label")} name={t("aria.motion")} />
      </div>
    </footer>
  );
}

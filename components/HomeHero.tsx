import Link from "next/link";
import InterferenceField from "@/components/nokta/InterferenceField";
import styles from "./HomeHero.module.css";

/* The first screen, made to be read at a glance.

   Two fields side by side in one frame. On the left, on plain ground with
   no dots behind it: who we are, the headline, one sentence saying what
   nokta makes and for whom, one red button to ask, and a quiet link to the
   work. On the right, the halftone plate: one of the studio's renderings
   (the Beat Building) screened into the raster (plate/pictureScreen.ts),
   so the picture shows what the sentence claims.

   The text used to lie over the moving raster, which made it hard to read,
   and the screen offered three levels of choice (two buttons and three
   audience links). The audience pages stay in the footer.

   On a phone the plate stands on top, the text below it. */

/** The rendering the plate screens: a 180x240 greyscale file (about 10KB).
    Sky and neighbours are darkened in it so the tower stands on ink. */
const PICTURE = "/projects/beatbuilding/halftone.jpg";

export default function HomeHero({
  eyebrow,
  title,
  sub,
  ctaWork,
  ctaContact,
  pictureAlt,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  ctaWork: string;
  ctaContact: string;
  /** What the plate shows, for screen readers: the canvas is hidden from
      assistive tech. */
  pictureAlt: string;
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.box}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.sub}>{sub}</p>
          <div className={styles.actions}>
            <Link href="/kontakt" className={styles.primary}>
              {ctaContact}
            </Link>
            <Link href="/arbeiten" className={styles.workLink}>
              {ctaWork} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className={styles.plate}>
          <InterferenceField picture={PICTURE} className={styles.field} />
          <p className="nk-sr-only">{pictureAlt}</p>
        </div>
      </div>
    </section>
  );
}

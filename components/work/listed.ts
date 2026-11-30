import type { ListedWork } from "@/components/sheet/Sheet";
import { workAnnotation } from "@/components/work/WorkAnno";
import { thumbAlt } from "@/lib/alt";
import type { Translate } from "@/lib/i18n";
import type { Print } from "@/lib/prints";
import type { Work } from "@/lib/works";

/** A work in the shape the index and the plates take: the same annotation
    the work's own page carries (kind · year · client or Eigenprojekt). */
export function listedWork(work: Work, t: Translate, src?: string): ListedWork {
  const anno = workAnnotation(work, t);
  return {
    href: `/arbeiten/${work.slug}`,
    title: work.title,
    src: src ?? work.thumb,
    alt: thumbAlt(work, t),
    kind: anno.kind,
    year: anno.year,
    client: anno.client,
  };
}

/** A shop print in the same shape: CAD-Druck · city · Shop. The building's
    year is not the print's, and the price stays on the print's own page. */
export function listedPrint(print: Print, t: Translate): ListedWork {
  return {
    href: `/shop/${print.slug}`,
    title: print.title,
    src: print.image,
    alt: `${print.title}, ${t("line.altSuffix")}`,
    kind: t("work.kind.cad"),
    year: print.subtitle,
    client: t("arbeiten.shopLabel"),
  };
}

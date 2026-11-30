import type { Metadata } from "next";
import { PageHead, Section, WorkStrip } from "@/components/sheet/Sheet";
import { getLocale, getT } from "@/lib/i18n";
import { PRINTS } from "@/lib/prints";
import { socialMetadata } from "@/lib/socialMeta";

/* /shop: the line prints, four framed A1 sheets. They used to hang on
   /arbeiten as a material of their own; here they are what they are, a
   product, and /arbeiten lists them as prints that link here.

   Head, then the four sheets in one row (they share one proportion, so they
   come out one size), each with title, city, format and price. The price
   is on this page and on each print's own page, nowhere else. */

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.shop.title");
  const description = t("meta.shop.desc");
  return {
    title,
    description,
    alternates: { canonical: "/shop" },
    ...socialMetadata({ title, description, locale, path: "/shop" }),
  };
}

export default async function ShopPage() {
  const t = await getT();

  return (
    <main>
      <PageHead title={t("shop.heading")} lead={t("shop.intro")} />

      <Section id="nk-shop-list" label={t("shop.listLabel")} fact={String(PRINTS.length)}>
        <WorkStrip
          perRow={4}
          works={PRINTS.map((print) => ({
            href: `/shop/${print.slug}`,
            src: print.image,
            alt: `${print.title}, ${t("line.altSuffix")}`,
            title: print.title,
            meta: `${print.subtitle} · A1 · ${print.price} €`,
          }))}
        />
      </Section>
    </main>
  );
}

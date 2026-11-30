import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Schibsted_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import NavLinks from "@/components/NavLinks";
import Wordmark from "@/components/Wordmark";
import { getLocale, getT } from "@/lib/i18n";
import { MOTION_INIT_SCRIPT } from "@/lib/motion";
import { studioJsonLd } from "@/lib/jsonld";
import { socialMetadata } from "@/lib/socialMeta";
import styles from "./layout.module.css";

/* Fonts are self-hosted at build time via next/font (GDPR: the browser never
   talks to Google Fonts). Exposed as a CSS variable consumed by tokens.css.

   ONE face: Schibsted Grotesk (docs/style.md). Loaded as two static weights,
   400 and 500, rather than the variable file, so nothing on the site can set
   heavier than 500: a rule asking for 700 gets the 500 face (base.css turns
   off synthetic bold). latin-ext carries Turkish; Japanese falls through to
   the system face named in --font. Normal style only: nothing is set italic. */
const schibsted = Schibsted_Grotesk({
  weight: ["400", "500"],
  style: ["normal"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-schibsted",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const locale = await getLocale();
  const title = t("meta.site.title");
  const description = t("meta.site.desc");
  return {
    title,
    description,
    metadataBase: new URL("https://www.nokta-studio.de"),
    // Studio-wide default social card. No `path` → no og:url here, so the
    // pages that inherit this block (studio, kontakt, legal…) don't pick up a
    // wrong canonical; home and the work pages set their own url. The card
    // image comes from app/opengraph-image.tsx + app/twitter-image.tsx.
    ...socialMetadata({ title, description, locale }),
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const t = await getT();
  return (
    // data-scroll-behavior="smooth" → Next disables smooth scrolling *during
    // route transitions* (so navigation lands cleanly at the top) while keeping
    // CSS smooth-scroll for in-page scrolling.
    // suppressHydrationWarning on <html>: the inline script below may add
    // data-motion="off" before React hydrates, which the server cannot know.
    // It covers this element's own attributes only, not its children.
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={schibsted.variable}
      suppressHydrationWarning
    >
      {/* suppressHydrationWarning: browser extensions (e.g. asbplayer) inject
          attributes on <body> before React hydrates; this scopes the warning
          to <body> only and doesn't hide real mismatches elsewhere. */}
      <body suppressHydrationWarning>
        {/* Restores the reader's motion switch (components/MotionToggle)
            before anything paints, so a stopped page never starts moving for
            a frame. Inline and first in <body>: a parser-blocking script this
            small costs nothing, and no next/script strategy runs before the
            first paint. Static string, no user data in it. */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_INIT_SCRIPT }} />
        {/* The sheet. Masthead, page and colophon are laid on one centred
            column capped at --content-max; past that the ink runs on to the
            edges of the screen, so a wide monitor shows a sheet on a ground
            instead of a layout stretched to fill it. */}
        {/* First in the tab order on every page: without it a keyboard reader
            walked the wordmark, four nav links and four language buttons again
            on every single navigation before reaching the page itself. */}
        {/* The studio, once, on every page. Service and work pages point at
            its @id. The address is NRW and DE only. No street, no postal
            code, no city, no phone. The Impressum carries the legal address.
            No client names, and no sameAs: the site links no profile. */}
        <JsonLd data={studioJsonLd(t("meta.home.desc"))} />
        <a href="#nk-main" className="nk-skip">
          {t("aria.skip")}
        </a>
        <div className={styles.shell}>
          {/* One row: the wordmark left, the four pages and the language
              right. Under 900px the pages fold into one menu button. It
              scrolls away with the page; nothing sticks. Impressum and
              Datenschutz live in the footer. */}
          <header className={styles.header}>
            <div className={styles.row}>
              <Link href="/" className={styles.brandWord} aria-label={t("aria.home")}>
                <Wordmark className={styles.brandLogo} />
              </Link>
              <NavLinks
                navLabel={t("aria.mainNav")}
                menuLabel={t("nav.menu")}
                closeLabel={t("nav.close")}
                languageLabel={t("aria.language")}
                locale={locale}
                items={[
                  { href: "/arbeiten", label: t("nav.arbeiten") },
                  { href: "/3d-visualisierung", label: t("nav.viz") },
                  { href: "/studio", label: t("nav.studio") },
                  { href: "/kontakt", label: t("nav.contact") },
                ]}
              />
            </div>
          </header>

          {children}

          <Footer />
        </div>

        {/* Nothing floats over the sheet any more. A plotted pointer — an
            accent dot on a trailing pen, swelling on links and shrinking to a
            registration mark on the work cards — used to live here, and a live
            Schriftfeld ticking 1:500 down to 1:1 before it. Both followed the
            reader down every page and sat over whatever happened to be in that
            corner. The pointer is the browser's own now. The per-page title
            blocks, which are part of a layout rather than floating above one,
            stay. */}

        {/* Visitor count: Vercel Web Analytics, cookieless, aggregated only.
            Described in the privacy policy (section 5). */}
        <Analytics />
      </body>
    </html>
  );
}

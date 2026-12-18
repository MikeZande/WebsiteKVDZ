import type { Metadata } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "@/shared/layout/ScrollToTop";
import { Marquee } from "@/shared/layout/Marquee";
import { SiteFooter } from "@/shared/layout/SiteFooter";
import { ShowcaseBackLink } from "@/shared/layout/ShowcaseBackLink";
import { SiteHeader } from "@/shared/layout/SiteHeader";
import { site } from "@/shared/config/site";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "Familiebedrijf en kraamexploitant: oliebollen en friet, vers bereid in onze eigen kraam.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${anton.variable} ${archivo.variable}`}>
      <body className="flex min-h-screen flex-col">
        <ScrollToTop />
        <a
          href="#inhoud"
          className="sr-only z-50 bg-ink px-4 py-3 font-bold text-mustard focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Naar de inhoud
        </a>
        <Marquee />
        <ShowcaseBackLink />
        <SiteHeader />
        <main id="inhoud" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}

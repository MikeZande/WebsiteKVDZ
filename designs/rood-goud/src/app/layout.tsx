import type { Metadata } from "next";
import { Cinzel, Lora, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "@/shared/layout/ScrollToTop";
import { SiteFooter } from "@/shared/layout/SiteFooter";
import { ShowcaseBackLink } from "@/shared/layout/ShowcaseBackLink";
import { SiteHeader } from "@/shared/layout/SiteHeader";
import { site } from "@/shared/config/site";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", display: "swap" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "Familiebedrijf en kraamexploitant: friet en oliebollen, vers bereid in onze eigen kraam.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${playfair.variable} ${cinzel.variable} ${lora.variable}`}>
      <body className="flex min-h-screen flex-col">
        <ScrollToTop />
        <a
          href="#inhoud"
          className="sr-only z-50 bg-gold-light px-4 py-2 font-engraved text-wine-950 focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          Naar de inhoud
        </a>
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

import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "@/shared/layout/ScrollToTop";
import { SiteFooter } from "@/shared/layout/SiteFooter";
import { ShowcaseBackLink } from "@/shared/layout/ShowcaseBackLink";
import { SiteHeader } from "@/shared/layout/SiteHeader";
import { site } from "@/shared/config/site";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "Familiebedrijf en kraamexploitant: friet en oliebollen, vers bereid in onze eigen kraam.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <ScrollToTop />
        <a
          href="#inhoud"
          className="sr-only z-50 bg-ink px-4 py-3 text-sm font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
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

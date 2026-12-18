import type { Metadata } from "next";
import "./globals.css";
import { ScrollToTop } from "@/shared/layout/ScrollToTop";
import { SiteFooter } from "@/shared/layout/SiteFooter";
import { ShowcaseBackLink } from "@/shared/layout/ShowcaseBackLink";
import { SiteHeader } from "@/shared/layout/SiteHeader";
import { site } from "@/shared/config/site";

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "Familiebedrijf en kraamexploitant: friet en oliebollen, vers bereid in onze eigen kraam.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="flex min-h-screen flex-col">
        <ScrollToTop />
        <ShowcaseBackLink />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

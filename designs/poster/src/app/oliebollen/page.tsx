import type { Metadata } from "next";
import { WinterBanner } from "@/domains/dordrecht/WinterBanner";
import { OliebollenMenu } from "@/domains/oliebollen/OliebollenMenu";
import { WarmUpSection } from "@/domains/oliebollen/WarmUpSection";
import { images } from "@/shared/config/images";
import { PageHero } from "@/shared/ui/PageHero";

export const metadata: Metadata = { title: "Oliebollen" };

export default function OliebollenPage() {
  return (
    <>
      <PageHero title="Versgebakken oliebollen en meer" image={images.oliebollen} imageAlt="Versgebakken oliebollen met poedersuiker" />
      <OliebollenMenu />
      <WarmUpSection />
      <WinterBanner title="In de winter vindt u ons in Dordrecht">
        Van half oktober tot en met 31 december staat onze kraam bij winkelcentrum Crabbehof.
      </WinterBanner>
    </>
  );
}

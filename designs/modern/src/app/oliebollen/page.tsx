import type { Metadata } from "next";
import { DordrechtBand } from "@/domains/dordrecht/DordrechtBand";
import { OliebollenMenu } from "@/domains/oliebollen/OliebollenMenu";
import { WarmUpSection } from "@/domains/oliebollen/WarmUpSection";
import { images } from "@/shared/config/images";
import { Button } from "@/shared/ui/Button";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "Oliebollen",
  description: "Dagvers gebakken oliebollen, appelbeignets en gebak. Met tips om oliebollen op te warmen.",
};

export default function OliebollenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Oliebollen"
        title="Versgebakken oliebollen en meer"
        intro="Dagvers gebakken met goede ingrediënten, zoals de familie Van der Zande dat al generaties doet."
        image={{ src: images.oliebollen, alt: "Versgebakken oliebollen met poedersuiker", position: "30% center" }}
      >
        <Button href="#opwarmen" variant="outline">
          Opwarmtips
        </Button>
      </PageHeader>
      <OliebollenMenu />
      <WarmUpSection />
      <DordrechtBand
        title="In de winter vindt u ons in Dordrecht"
        text="Van half oktober tot en met 31 december staat onze kraam bij winkelcentrum Crabbehof."
      />
    </>
  );
}

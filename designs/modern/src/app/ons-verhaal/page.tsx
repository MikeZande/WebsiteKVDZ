import type { Metadata } from "next";
import { OurStory } from "@/domains/about/OurStory";
import { images } from "@/shared/config/images";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "Ons verhaal",
  description: "Het oliebollenvak zit al generaties in de familie Van der Zande. Dagvers, met goede ingrediënten.",
};

export default function OnsVerhaalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ons verhaal"
        title="Het vak zit in de familie"
        intro="De baktechniek is door de jaren heen gemoderniseerd. Het geheim van goed gebak is hetzelfde gebleven: dagvers, met goede ingrediënten."
        image={{ src: images.gebakkraam, alt: "Onze gebakkraam" }}
      />
      <OurStory />
    </>
  );
}

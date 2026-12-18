import type { Metadata } from "next";
import { OurStory } from "@/domains/about/OurStory";
import { images } from "@/shared/config/images";
import { PageHero } from "@/shared/ui/PageHero";

export const metadata: Metadata = {
  title: "Ons verhaal",
  description: "Het oliebollenvak zit al generaties in de familie Van der Zande. Dagvers, met goede ingrediënten.",
};

export default function OnsVerhaalPage() {
  return (
    <>
      <PageHero
        title="Ons verhaal"
        image={{ src: images.gebakkraam, alt: "Bezoekers bij onze gebakkraam", position: "center 40%" }}
      />
      <OurStory />
    </>
  );
}

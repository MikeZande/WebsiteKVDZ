import type { Metadata } from "next";
import { OpeningHours } from "@/domains/dordrecht/OpeningHours";
import { images } from "@/shared/config/images";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "Oliebollen in Dordrecht",
  description: "Openingstijden en locatie van onze oliebollenkraam in Dordrecht tijdens de wintermaanden.",
};

export default function DordrechtPage() {
  return (
    <>
      <PageHeader
        eyebrow="Winterkraam"
        title="Oliebollen in Dordrecht"
        intro="Van half oktober tot en met 31 december staat onze gebakkraam in Dordrecht. Kom langs voor dagverse oliebollen."
        image={{ src: images.team, alt: "Ons team achter de toonbank" }}
      />
      <OpeningHours />
    </>
  );
}

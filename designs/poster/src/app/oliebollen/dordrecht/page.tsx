import type { Metadata } from "next";
import { OpeningHoursSection } from "@/domains/dordrecht/OpeningHoursSection";
import { images } from "@/shared/config/images";
import { PageHero } from "@/shared/ui/PageHero";

export const metadata: Metadata = {
  title: "Oliebollen in Dordrecht",
  description: "Openingstijden en locatie van onze oliebollenkraam in Dordrecht tijdens de wintermaanden.",
};

export default function DordrechtPage() {
  return (
    <>
      <PageHero title="Oliebollen in Dordrecht" image={images.team} imageAlt="Ons team achter de toonbank" />
      <OpeningHoursSection />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { OpeningHoursSection } from "@/domains/dordrecht/OpeningHoursSection";
import { images } from "@/shared/config/images";
import { PageHero } from "@/shared/ui/PageHero";
import { Kicker } from "@/shared/ui/Typography";

export const metadata: Metadata = {
  title: "Oliebollen in Dordrecht",
  description: "Openingstijden en locatie van onze oliebollenkraam in Dordrecht tijdens de wintermaanden.",
};

export default function DordrechtPage() {
  return (
    <>
      <PageHero
        kicker={
          <Kicker>
            <Link href="/oliebollen" className="hover:underline">
              Terug naar oliebollen
            </Link>
          </Kicker>
        }
        title="Oliebollen in Dordrecht"
        image={{ src: images.team, alt: "Ons team achter de toonbank", position: "center 35%" }}
      />
      <OpeningHoursSection />
    </>
  );
}

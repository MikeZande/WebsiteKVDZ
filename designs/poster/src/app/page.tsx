import { EventCta } from "@/domains/home/EventCta";
import { ProductEntries } from "@/domains/home/ProductEntries";
import { WinterBanner } from "@/domains/dordrecht/WinterBanner";
import { images } from "@/shared/config/images";
import { PageHero } from "@/shared/ui/PageHero";

export default function HomePage() {
  return (
    <>
      <PageHero
        title="Versgebakken, met aandacht en vakmanschap"
        image={images.oliebollen}
        imageAlt="Versgebakken oliebollen met poedersuiker"
        sticker="Dagvers gebakken"
        description="Al generaties lang verkopen wij de lekkerste oliebollen. Daarnaast bakken we ook verse friet in onze frietkraam."
      />
      <ProductEntries />
      <WinterBanner title="In de winter staan wij in Dordrecht">
        Van half oktober tot en met 31 december staat onze kraam in Dordrecht.
      </WinterBanner>
      <EventCta />
    </>
  );
}

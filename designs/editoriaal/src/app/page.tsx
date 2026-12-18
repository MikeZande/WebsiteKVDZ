import { WinterBanner } from "@/domains/dordrecht/WinterBanner";
import { EventCta } from "@/domains/home/EventCta";
import { HomeHero } from "@/domains/home/HomeHero";
import { ProductEntries } from "@/domains/home/ProductEntries";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ProductEntries />
      <WinterBanner title="In de winter staan wij in Dordrecht">
        Van half oktober tot en met 31 december staat onze kraam in Dordrecht.
      </WinterBanner>
      <EventCta />
    </>
  );
}

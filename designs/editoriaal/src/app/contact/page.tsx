import type { Metadata } from "next";
import { ContactIntro } from "@/domains/contact/ContactIntro";
import { EventRequests } from "@/domains/contact/EventRequests";
import { WinterBanner } from "@/domains/dordrecht/WinterBanner";
import { PageHero } from "@/shared/ui/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Neem contact op voor vragen, bestellingen of een kraam op uw evenement.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        description="Vragen over onze oliebollen of friet, of een bestelling plaatsen? Bel of mail ons, wij helpen u graag."
      />
      <ContactIntro />
      <EventRequests />
      <WinterBanner title="Onze winterkraam in Dordrecht">
        Van half oktober tot en met 31 december staat een van onze gebakkramen bij winkelcentrum Crabbehof in Dordrecht.
      </WinterBanner>
    </>
  );
}

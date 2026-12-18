import type { Metadata } from "next";
import { ContactIntro } from "@/domains/contact/ContactIntro";
import { EventRequests } from "@/domains/contact/EventRequests";
import { WinterBanner } from "@/domains/dordrecht/WinterBanner";
import { images } from "@/shared/config/images";
import { PageHero } from "@/shared/ui/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Neem contact op voor vragen, bestellingen of een kraam op uw evenement.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" image={images.team} imageAlt="Ons team achter de toonbank" />
      <ContactIntro />
      <EventRequests />
      <WinterBanner title="Wintermaanden in Dordrecht">
        Van half oktober tot en met 31 december staat een van onze gebakkramen bij winkelcentrum Crabbehof in Dordrecht.
      </WinterBanner>
    </>
  );
}

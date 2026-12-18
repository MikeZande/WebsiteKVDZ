import type { Metadata } from "next";
import { ContactOptions } from "@/domains/contact/ContactOptions";
import { EventRequests } from "@/domains/contact/EventRequests";
import { DordrechtBand } from "@/domains/dordrecht/DordrechtBand";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description: "Neem contact op voor vragen, bestellingen of een kraam op uw evenement.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Bel of mail ons"
        intro="Vragen over onze oliebollen of friet, of een bestelling plaatsen? Wij helpen u graag."
      />
      <ContactOptions />
      <EventRequests />
      <DordrechtBand
        title="Wintermaanden in Dordrecht"
        text="Van half oktober tot en met 31 december staat een van onze gebakkramen bij winkelcentrum Crabbehof."
      />
    </>
  );
}

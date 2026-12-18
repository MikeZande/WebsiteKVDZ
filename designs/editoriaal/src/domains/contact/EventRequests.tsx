import { DefinitionList } from "@/shared/ui/DefinitionList";
import { Section } from "@/shared/ui/Section";
import { Lead, SectionTitle } from "@/shared/ui/Typography";

const offers = [
  { term: "Oliebollen", description: "Dagvers gebakken, met goede ingrediënten." },
  { term: "Friet", description: "Verse friet uit onze eigen frietkraam." },
  { term: "Het hele jaar door", description: "Wij zetten onze producten graag het hele jaar op de kaart." },
];

export function EventRequests() {
  return (
    <Section tone="sand">
      <div className="grid gap-12 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-5">
          <SectionTitle>Een kraam op uw evenement?</SectionTitle>
          <Lead className="mt-5">
            Met veel plezier gaan wij in op verzoeken om de gasten van uiteenlopende evenementen te verrassen. Vertel ons
            wat u in gedachten heeft, dan kijken we samen naar de mogelijkheden.
          </Lead>
        </div>
        <DefinitionList items={offers} className="md:col-span-6 md:col-start-7" />
      </div>
    </Section>
  );
}

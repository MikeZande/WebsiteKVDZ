import { DefinitionList } from "@/shared/ui/DefinitionList";
import { Section } from "@/shared/ui/Section";
import { SplitLayout } from "@/shared/ui/SplitLayout";
import { SectionHeading } from "@/shared/ui/Typography";

const offers = [
  { term: "Oliebollen", description: "Dagvers gebakken, met goede ingrediënten." },
  { term: "Friet", description: "Verse friet uit onze eigen frietkraam." },
  { term: "Het hele jaar door", description: "Wij zetten onze producten graag het hele jaar op de kaart." },
];

export function EventRequests() {
  return (
    <Section tone="mustard">
      <SplitLayout align="start">
        <div>
          <SectionHeading
            title="Een kraam op uw evenement?"
            lead="Met veel plezier gaan wij in op verzoeken om de gasten van uiteenlopende evenementen te verrassen. Vertel ons wat u in gedachten heeft, dan kijken we samen naar de mogelijkheden."
          />
        </div>
        <DefinitionList items={offers} />
      </SplitLayout>
    </Section>
  );
}

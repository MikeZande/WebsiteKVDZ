import { images } from "@/shared/config/images";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { Eyebrow, Heading, Lead } from "@/shared/ui/Typography";

const offers = [
  { term: "Oliebollen", description: "Dagvers gebakken, met goede ingrediënten." },
  { term: "Friet", description: "Verse friet uit onze eigen frietkraam." },
  { term: "Het hele jaar door", description: "Wij zetten onze producten graag het hele jaar op de kaart." },
];

export function EventRequests() {
  return (
    <Section tone="sand">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow>Evenementen</Eyebrow>
          <Heading>Een kraam op uw evenement?</Heading>
          <Lead>
            Met veel plezier gaan wij in op verzoeken om de gasten van uiteenlopende evenementen te verrassen. Vertel ons wat
            u in gedachten heeft, dan kijken we samen naar de mogelijkheden.
          </Lead>
          <dl className="mt-10">
            {offers.map((offer) => (
              <div key={offer.term} className="border-t-2 border-ink/10 py-5">
                <dt className="font-display text-2xl font-bold tracking-tight">{offer.term}</dt>
                <dd className="mt-1 text-muted">{offer.description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Photo src={images.kraamEvenement} alt="Onze kraam op een evenement" className="h-[360px] lg:col-span-6 lg:h-[560px]" />
      </div>
    </Section>
  );
}

import { PlaceholderNote } from "@/shared/ui/PlaceholderNote";
import { Section } from "@/shared/ui/Section";
import { Eyebrow, Heading, Lead } from "@/shared/ui/Typography";
import { WarmUpTips } from "./WarmUpTips";

export function WarmUpSection() {
  return (
    <Section id="opwarmen">
      <Eyebrow>Opwarmtips</Eyebrow>
      <Heading>Oliebollen opwarmen</Heading>
      <Lead>Een dag later nog even lekker als vers? Kies hoe u opwarmt.</Lead>
      <PlaceholderNote>
        Tijdelijke placeholder: de tijden en temperaturen hieronder zijn voorbeeldwaarden en nog niet definitief.
      </PlaceholderNote>
      <WarmUpTips />
    </Section>
  );
}

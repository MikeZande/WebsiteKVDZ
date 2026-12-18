import { PlaceholderNote } from "@/shared/ui/PlaceholderNote";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";
import { WarmUpTips } from "./WarmUpTips";

export function WarmUpSection() {
  return (
    <Section id="opwarmen" tone="carmine">
      <SectionHeading title="Oliebollen opwarmen" lead="Een dag later nog even lekker als vers? Kies hoe u opwarmt." />
      <PlaceholderNote>
        Tijdelijke placeholder: de tijden en temperaturen hieronder zijn voorbeeldwaarden en nog niet definitief.
      </PlaceholderNote>
      <WarmUpTips />
    </Section>
  );
}

import { PlaceholderNote } from "@/shared/ui/PlaceholderNote";
import { Section } from "@/shared/ui/Section";
import { Lead, SectionTitle } from "@/shared/ui/Typography";
import { WarmUpTips } from "./WarmUpTips";

export function WarmUpSection() {
  return (
    <Section id="opwarmen" tone="sand">
      <div className="grid gap-12 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-4">
          <SectionTitle>Oliebollen opwarmen</SectionTitle>
          <Lead className="mt-5">Een dag later nog even lekker als vers? Kies hoe u opwarmt.</Lead>
          <PlaceholderNote>
            Tijdelijke placeholder: de tijden en temperaturen hieronder zijn voorbeeldwaarden en nog niet definitief.
          </PlaceholderNote>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <WarmUpTips />
        </div>
      </div>
    </Section>
  );
}

import { images } from "@/shared/config/images";
import { LinkCard } from "@/shared/ui/LinkCard";
import { Section } from "@/shared/ui/Section";
import { SectionTitle } from "@/shared/ui/Typography";

export function ProductEntries() {
  return (
    <Section>
      <SectionTitle>Waar kunt u ons voor vinden?</SectionTitle>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <LinkCard
          href="/oliebollen"
          title="Oliebollen"
          description="Met of zonder rozijnen, met een flinke laag poedersuiker."
          image={images.oliebollen}
        />
        <LinkCard
          href="/friet"
          title="Friet"
          description="Verantwoord gefrituurd, vers bereid in onze kraam."
          image={images.friet}
        />
      </div>
    </Section>
  );
}

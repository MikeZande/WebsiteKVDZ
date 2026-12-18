import { images } from "@/shared/config/images";
import { LinkCard } from "@/shared/ui/LinkCard";
import { Section } from "@/shared/ui/Section";
import { SectionTitle } from "@/shared/ui/Typography";

export function ProductEntries() {
  return (
    <Section tone="paper" className="pt-24 md:pt-28">
      <SectionTitle>Waar kunt u ons voor vinden?</SectionTitle>
      <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-start md:gap-8">
        <LinkCard
          href="/oliebollen"
          title="Oliebollen"
          description="Met of zonder rozijnen, met een flinke laag poedersuiker."
          image={images.oliebollen}
          className="md:col-span-7 md:-rotate-1"
        />
        <LinkCard
          href="/friet"
          title="Friet"
          description="Verantwoord gefrituurd, vers bereid in onze kraam."
          image={images.friet}
          accent="mint"
          className="md:col-span-5 md:mt-16 md:rotate-1"
        />
      </div>
    </Section>
  );
}

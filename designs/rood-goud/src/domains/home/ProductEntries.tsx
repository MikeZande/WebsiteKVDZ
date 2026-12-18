import { images } from "@/shared/config/images";
import { LinkCard } from "@/shared/ui/LinkCard";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";

export function ProductEntries() {
  return (
    <Section tone="ivory">
      <SectionHeading title="Waar kunt u ons voor vinden?" align="center" />
      <div className="mt-12 grid gap-8 md:grid-cols-5">
        <LinkCard
          href="/oliebollen"
          title="Oliebollen"
          description="Met of zonder rozijnen, met een flinke laag poedersuiker."
          image={images.oliebollen}
          className="md:col-span-3"
        />
        <LinkCard
          href="/friet"
          title="Friet"
          description="Verantwoord gefrituurd, vers bereid in onze kraam."
          image={images.friet}
          className="md:col-span-2"
        />
      </div>
    </Section>
  );
}

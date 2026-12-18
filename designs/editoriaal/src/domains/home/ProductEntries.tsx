import { images } from "@/shared/config/images";
import { EntryLink } from "@/shared/ui/EntryLink";
import { Section } from "@/shared/ui/Section";
import { SectionTitle } from "@/shared/ui/Typography";

export function ProductEntries() {
  return (
    <Section tone="sand">
      <SectionTitle className="max-w-[16ch]">Waar kunt u ons voor vinden?</SectionTitle>
      <div className="mt-14 grid gap-16 md:mt-20 md:grid-cols-12 md:gap-x-10">
        <EntryLink
          href="/oliebollen"
          index="01"
          title="Oliebollen"
          description="Met of zonder rozijnen, met een flinke laag poedersuiker."
          image={images.oliebollen}
          imageAlt="Versgebakken oliebollen met poedersuiker"
          photoClassName="aspect-[4/3]"
          position="60% center"
          className="md:col-span-7"
        />
        <EntryLink
          href="/friet"
          index="02"
          title="Friet"
          description="Verantwoord gefrituurd, vers bereid in onze kraam."
          image={images.friet}
          imageAlt="Verse friet in de bak van onze frietkraam"
          photoClassName="aspect-square"
          position="45% center"
          className="md:col-span-4 md:col-start-9 md:mt-40"
        />
      </div>
    </Section>
  );
}

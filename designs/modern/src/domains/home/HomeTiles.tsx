import { images } from "@/shared/config/images";
import { Section } from "@/shared/ui/Section";
import { Tile } from "@/shared/ui/Tile";
import { Eyebrow, Heading } from "@/shared/ui/Typography";

export function HomeTiles() {
  return (
    <Section tone="sand">
      <Eyebrow>Waar kunt u ons voor vinden</Eyebrow>
      <Heading className="max-w-[16ch]">Oliebollen voorop, friet ernaast</Heading>
      <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
        <Tile
          href="/oliebollen"
          label="Oliebollen"
          title="Onze oliebollen"
          text="Met of zonder rozijnen, met een flinke laag poedersuiker. Ook voor appelbeignets en gebak bent u bij ons goed."
          tone="red"
          image={{ src: images.gebakkraam, alt: "Onze gebakkraam" }}
          className="min-h-[420px] lg:col-span-7 lg:row-span-2 lg:min-h-[560px]"
        />
        <Tile
          href="/friet"
          label="Friet"
          title="Verse friet"
          text="Verantwoord gefrituurd, vers bereid in onze eigen kraam."
          image={{ src: images.friet, alt: "Verse friet uit onze kraam" }}
          className="lg:col-span-5"
        />
        <Tile
          href="/oliebollen#opwarmen"
          label="Tips"
          title="Oliebollen opwarmen"
          text="Een dag later nog even lekker als vers. Zo doet u dat in de airfryer, oven of magnetron."
          tone="gold"
          className="lg:col-span-5"
        />
      </div>
    </Section>
  );
}

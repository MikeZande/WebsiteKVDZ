import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Button } from "@/shared/ui/Button";
import { Container } from "@/shared/ui/Container";
import { Photo } from "@/shared/ui/Photo";
import { Kicker, Lead } from "@/shared/ui/Typography";

export function HomeHero() {
  return (
    <header className="pb-20 pt-14 md:pb-28 md:pt-24">
      <Container>
        <Kicker>Familiebedrijf uit {site.city}</Kicker>
        <h1 className="mt-8 max-w-[14ch] font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] tracking-[-0.025em]">
          Versgebakken, met aandacht en <em className="text-crust-deep">vakmanschap</em>
        </h1>
        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:items-end">
          <Photo
            src={images.kraamEvenement}
            alt="Onze kraam op een evenement, met bezoekers ervoor"
            priority
            position="45% 30%"
            sizes="(min-width: 768px) 66vw, 100vw"
            className="aspect-[4/3] md:col-span-8 md:aspect-[16/10]"
          />
          <div className="md:col-span-4">
            <Lead>
              Al generaties lang verkopen wij de lekkerste oliebollen. Daarnaast bakken we ook verse friet in onze
              frietkraam.
            </Lead>
            <Button href="/oliebollen" className="mt-8">
              Bekijk onze oliebollen
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}

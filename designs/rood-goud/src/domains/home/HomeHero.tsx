import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { ArchPhoto } from "@/shared/ui/ArchPhoto";
import { Button } from "@/shared/ui/Button";
import { Container } from "@/shared/ui/Container";
import { Ornament } from "@/shared/ui/Ornament";

export function HomeHero() {
  return (
    <section className="overflow-hidden bg-carmine bg-[radial-gradient(ellipse_at_top_left,var(--color-carmine-light),transparent_60%)] py-16 md:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="font-engraved text-sm font-bold uppercase tracking-[0.22em] text-gold-light">
            Familiebedrijf uit {site.city}
          </p>
          <h1 className="mt-5 font-display text-[clamp(40px,6vw,68px)] font-bold leading-[1.05] text-gold-pale">
            Versgebakken, met aandacht en <em className="font-normal text-gold-light">vakmanschap</em>
          </h1>
          <Ornament className="-ml-1 mt-6" />
          <p className="mt-6 max-w-[48ch] text-lg text-ivory/90 md:text-xl">
            Al generaties lang verkopen wij de lekkerste oliebollen. Daarnaast bakken we ook verse friet in onze
            frietkraam.
          </p>
          <Button href="/oliebollen" className="mt-9">
            Onze oliebollen
          </Button>
        </div>
        <div className="relative mx-auto w-full max-w-[440px]">
          <ArchPhoto
            src={images.oliebollen}
            alt="Versgebakken oliebollen met poedersuiker"
            position="35% center"
            className="h-[380px] bg-wine-900 md:h-[460px]"
          />
          <div className="absolute -bottom-6 -left-4 flex size-32 rotate-[-10deg] items-center justify-center rounded-full border-2 border-gold-dark bg-linear-to-br from-gold-pale via-gold to-gold-dark p-1.5 shadow-plaque md:-left-10 md:size-36">
            <div className="flex size-full items-center justify-center rounded-full border border-wine-900/40 text-center font-engraved text-sm font-bold uppercase leading-snug tracking-[0.12em] text-wine-950">
              Dagvers
              <br />
              gebakken
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

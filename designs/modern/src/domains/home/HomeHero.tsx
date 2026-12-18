import Link from "next/link";
import { dordrecht } from "@/domains/dordrecht/info";
import { images } from "@/shared/config/images";
import { Button } from "@/shared/ui/Button";
import { Container } from "@/shared/ui/Container";
import { PinIcon } from "@/shared/ui/icons";
import { Photo } from "@/shared/ui/Photo";
import { Eyebrow } from "@/shared/ui/Typography";

export function HomeHero() {
  return (
    <div className="pb-20 pt-12 md:pb-28 md:pt-20">
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow>Familiebedrijf uit Bergen op Zoom</Eyebrow>
          <h1 className="font-display text-[clamp(48px,7.5vw,96px)] font-bold leading-[0.95] tracking-tight">
            Dagvers gebakken, al <span className="text-red">generaties</span> lang
          </h1>
          <p className="mt-8 max-w-[46ch] text-xl leading-relaxed text-muted">
            Wij bakken oliebollen met goede ingrediënten en veel vakmanschap. En in onze eigen frietkraam bakken we verse
            friet.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/oliebollen">Bekijk onze oliebollen</Button>
            <Button href="/contact" variant="outline">
              Kraam op uw evenement
            </Button>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <Photo
            src={images.oliebollen}
            alt="Versgebakken oliebollen met poedersuiker"
            priority
            position="30% center"
            className="h-[360px] sm:h-[460px] lg:h-[560px]"
          />
          <div aria-hidden className="absolute -right-3 -top-3 hidden size-24 rounded-full bg-gold sm:block" />
          <Link
            href={dordrecht.href}
            className="group absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-[22px] bg-white p-4 pr-6 shadow-float transition-transform hover:-translate-y-0.5 sm:inset-x-auto sm:bottom-6 sm:left-6"
          >
            <span className="grid size-12 flex-none place-items-center rounded-2xl bg-red text-gold">
              <PinIcon className="size-6" />
            </span>
            <span>
              <span className="block font-display text-lg font-bold leading-tight group-hover:underline">
                Winterkraam in Dordrecht
              </span>
              <span className="block text-sm text-muted">{dordrecht.season}</span>
            </span>
          </Link>
        </div>
      </Container>
    </div>
  );
}

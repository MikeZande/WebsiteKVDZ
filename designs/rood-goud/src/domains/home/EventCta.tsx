import Image from "next/image";
import { images } from "@/shared/config/images";
import { Button } from "@/shared/ui/Button";
import { Section } from "@/shared/ui/Section";
import { Lead, SectionTitle } from "@/shared/ui/Typography";
import { Ornament } from "@/shared/ui/Ornament";

export function EventCta() {
  return (
    <Section tone="carmine">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center rounded-full border-2 border-gold bg-ivory p-2 shadow-plaque">
          <div className="flex size-full items-center justify-center rounded-full border border-gold/70 p-8">
            <Image
              src={images.kraam}
              alt="Tekening van onze gebakkraam"
              width={300}
              height={201}
              className="h-auto w-full"
            />
          </div>
        </div>
        <div className="text-center md:text-left">
          <SectionTitle>Een kraam op uw evenement?</SectionTitle>
          <Ornament className="mx-auto mt-3 md:-ml-1" />
          <Lead className="mx-auto md:mx-0">Neem contact op voor de mogelijkheden voor uw kermis, markt of feest.</Lead>
          <Button href="/contact" className="mt-8">
            Naar contact
          </Button>
        </div>
      </div>
    </Section>
  );
}

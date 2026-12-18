import { images } from "@/shared/config/images";
import { Button } from "@/shared/ui/Button";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { Eyebrow, Heading, Lead } from "@/shared/ui/Typography";

export function EventBand() {
  return (
    <Section tone="red">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow>Evenementen</Eyebrow>
          <Heading>
            Een kraam op uw <span className="text-gold">evenement</span>?
          </Heading>
          <Lead>
            Kermis, markt of feest: met veel plezier verrassen wij uw gasten met oliebollen of friet. Vertel ons wat u in
            gedachten heeft.
          </Lead>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact" variant="gold">
              Neem contact op
            </Button>
          </div>
        </div>
        <Photo src={images.kraamEvenement} alt="Onze kraam op een evenement" className="h-[320px] lg:h-[440px]" />
      </div>
    </Section>
  );
}

import { images } from "@/shared/config/images";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { Sticker } from "@/shared/ui/Sticker";

export function OurStory() {
  return (
    <Section tone="paper">
      <div className="grid gap-16 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div className="grid max-w-[62ch] gap-5 text-lg font-medium md:text-xl">
          <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[5.5rem] first-letter:leading-[0.8]">
            Het oliebollenvak zit al generaties in de familie. Ik heb het geleerd van mijn vader Jan
            (Johannes/Joh.) van der Zande, die zijn kennis weer heeft van zijn vader. Na het overlijden van
            mijn vader in 1999 heb ik het oliebollenbedrijf overgenomen.
          </p>
          <p>
            De baktechniek is door de jaren heen gemoderniseerd, het geheim van goed gebak is voor ons
            hetzelfde gebleven: dagvers met goede ingrediënten. Wij zien het als een uitdaging om onze
            producten het hele jaar door op de kaart te zetten. Een van onze gebakkramen staat van half
            oktober tot en met 31 december bij winkelcentrum Crabbehof in Dordrecht. Daarnaast gaan we met
            veel plezier in op verzoeken om de gasten van uiteenlopende evenementen te verrassen met
            oliebollen of friet!
          </p>
        </div>
        <div className="relative">
          <Photo
            src={images.kraamEvenement}
            alt="Onze kraam op een evenement"
            tilt="left"
            position="40% center"
            className="aspect-square w-full"
          />
          <div className="absolute -right-3 -top-12 md:-right-10">
            <Sticker tone="mint">Familie&shy;bedrijf</Sticker>
          </div>
        </div>
      </div>
    </Section>
  );
}

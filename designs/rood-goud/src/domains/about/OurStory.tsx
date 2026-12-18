import { images } from "@/shared/config/images";
import { ArchPhoto } from "@/shared/ui/ArchPhoto";
import { Section } from "@/shared/ui/Section";

export function OurStory() {
  return (
    <Section tone="ivory">
      <div className="grid items-start gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="grid max-w-[64ch] gap-5 text-lg text-ink md:text-xl md:leading-relaxed">
          <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-7xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-carmine">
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
        <ArchPhoto
          src={images.kraamEvenement}
          alt="Onze kraam op een evenement"
          position="30% center"
          className="mx-auto h-[440px] w-full max-w-[380px]"
        />
      </div>
    </Section>
  );
}

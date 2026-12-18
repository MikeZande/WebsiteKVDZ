import { images } from "@/shared/config/images";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { Kicker } from "@/shared/ui/Typography";

export function OurStory() {
  return (
    <Section>
      <div className="grid gap-10 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-3">
          <Kicker>Familiebedrijf</Kicker>
        </div>
        <div className="grid max-w-[62ch] gap-6 text-lg leading-relaxed md:col-span-8 md:col-start-5">
          <p className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-snug first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[4.6em] first-letter:leading-[0.8] first-letter:text-crust-deep">
            Het oliebollenvak zit al generaties in de familie. Ik heb het geleerd van mijn vader Jan (Johannes/Joh.) van
            der Zande, die zijn kennis weer heeft van zijn vader. Na het overlijden van mijn vader in 1999 heb ik het
            oliebollenbedrijf overgenomen.
          </p>
          <p>
            De baktechniek is door de jaren heen gemoderniseerd, het geheim van goed gebak is voor ons hetzelfde gebleven:
            dagvers met goede ingrediënten. Wij zien het als een uitdaging om onze producten het hele jaar door op de kaart
            te zetten. Een van onze gebakkramen staat van half oktober tot en met 31 december bij winkelcentrum Crabbehof
            in Dordrecht. Daarnaast gaan we met veel plezier in op verzoeken om de gasten van uiteenlopende evenementen te
            verrassen met oliebollen of friet!
          </p>
        </div>
      </div>
      <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-12 md:gap-x-10">
        <Photo
          src={images.team}
          alt="Ons team achter de toonbank"
          position="40% center"
          className="aspect-[4/3] md:col-span-7 md:aspect-[3/2]"
        />
        <Photo
          src={images.kraamEvenement}
          alt="Onze kraam op een evenement"
          position="50% 20%"
          sizes="(min-width: 768px) 40vw, 100vw"
          className="aspect-[4/3] md:col-span-4 md:col-start-9 md:mt-32 md:aspect-[4/5]"
        />
      </div>
    </Section>
  );
}

import { images } from "@/shared/config/images";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { Eyebrow, Heading } from "@/shared/ui/Typography";

const timeline = [
  { when: "Het begin", what: "Mijn opa leerde het oliebollenvak aan mijn vader." },
  { when: "Jan van der Zande", what: "Mijn vader Jan (Johannes/Joh.) van der Zande leerde mij het vak." },
  { when: "1999", what: "Na het overlijden van mijn vader nam ik het oliebollenbedrijf over." },
  { when: "Nu", what: "Onze kramen staan in Dordrecht en op evenementen, met oliebollen en friet." },
];

export function OurStory() {
  return (
    <>
      <Section tone="sand">
        <Eyebrow>Van vader op zoon</Eyebrow>
        <Heading>Generaties vakmanschap</Heading>
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {timeline.map((item, index) => (
            <li key={item.when} className="border-t-4 border-red pt-6">
              <p className="font-display text-sm font-bold text-red">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{item.when}</h3>
              <p className="mt-2 text-lg text-muted">{item.what}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Photo src={images.kraamEvenement} alt="Onze kraam op een evenement" className="h-[340px] lg:col-span-6 lg:h-[460px]" />
          <div className="lg:col-span-6 lg:pl-6">
            <Eyebrow>Het hele jaar door</Eyebrow>
            <Heading>Niet alleen rond oudjaar</Heading>
            <div className="mt-8 grid gap-5 text-lg leading-relaxed text-muted">
              <p>
                Wij zien het als een uitdaging om onze producten het hele jaar door op de kaart te zetten. Een van onze
                gebakkramen staat van half oktober tot en met 31 december bij winkelcentrum Crabbehof in Dordrecht.
              </p>
              <p>
                Daarnaast gaan we met veel plezier in op verzoeken om de gasten van uiteenlopende evenementen te verrassen met
                oliebollen of friet.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

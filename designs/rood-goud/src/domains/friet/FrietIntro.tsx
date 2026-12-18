import Image from "next/image";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Fact, Placeholder } from "@/shared/ui/Fact";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";

const link = "underline decoration-gold decoration-2 underline-offset-4 hover:text-carmine";

export function FrietIntro() {
  return (
    <Section tone="ivory">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <SectionHeading
            title="Onze friet"
            lead={<Placeholder>[Korte tekst over de friet: aardappelsoort, bereiding, saus- en snackassortiment.]</Placeholder>}
          />
          <div className="mt-8 inline-flex items-center gap-4 border-2 border-gold bg-ivory-deep py-2 pl-2 pr-5 text-ink-soft">
            <Image src={images.verantwoordFrituren} alt="Keurmerk verantwoord frituren" width={64} height={64} />
            Wij frituren verantwoord.
          </div>
        </div>
        <div className="grid content-start gap-8">
          <Fact label="Waar">
            <Placeholder>[Standplaatsen / evenementen]</Placeholder>
          </Fact>
          <Fact label="Wanneer">
            <Placeholder>[Seizoen en tijden]</Placeholder>
          </Fact>
          <Fact label="Evenement boeken?">
            <a className={link} href={site.phone.href}>
              {site.phone.label}
            </a>
            <br />
            <a className={link} href={site.email.href}>
              {site.email.label}
            </a>
          </Fact>
        </div>
      </div>
    </Section>
  );
}

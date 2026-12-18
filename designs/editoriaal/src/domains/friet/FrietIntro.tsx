import Image from "next/image";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Fact, Placeholder } from "@/shared/ui/Fact";
import { Section } from "@/shared/ui/Section";
import { TextLink } from "@/shared/ui/TextLink";
import { Lead, SectionTitle } from "@/shared/ui/Typography";

export function FrietIntro() {
  return (
    <Section>
      <div className="grid gap-14 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-6">
          <SectionTitle>Onze friet</SectionTitle>
          <Lead className="mt-5">
            <Placeholder>[Korte tekst over de friet: aardappelsoort, bereiding, saus- en snackassortiment.]</Placeholder>
          </Lead>
          <div className="mt-10 flex items-center gap-4 border-t border-line pt-6 text-muted">
            <Image src={images.verantwoordFrituren} alt="Keurmerk verantwoord frituren" width={56} height={59} />
            Wij frituren verantwoord.
          </div>
        </div>
        <div className="grid content-start gap-8 md:col-span-5 md:col-start-8 md:pt-4">
          <Fact label="Waar">
            <Placeholder>[Standplaatsen / evenementen]</Placeholder>
          </Fact>
          <Fact label="Wanneer">
            <Placeholder>[Seizoen en tijden]</Placeholder>
          </Fact>
          <Fact label="Evenement boeken?">
            <TextLink href={site.phone.href}>{site.phone.label}</TextLink>
            <br />
            <TextLink href={site.email.href}>{site.email.label}</TextLink>
          </Fact>
        </div>
      </div>
    </Section>
  );
}

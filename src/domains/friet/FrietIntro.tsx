import Image from "next/image";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Fact, Placeholder } from "@/shared/ui/Fact";
import { Section } from "@/shared/ui/Section";
import { SplitLayout } from "@/shared/ui/SplitLayout";
import { SectionHeading } from "@/shared/ui/Typography";

export function FrietIntro() {
  return (
    <Section>
      <SplitLayout>
        <div>
          <SectionHeading
            title="Onze friet"
            lead={<Placeholder>[Korte tekst over de friet: aardappelsoort, bereiding, saus- en snackassortiment.]</Placeholder>}
          />
          <div className="mt-6 flex items-center gap-3.5 font-sans text-[15px] text-muted">
            <Image src={images.verantwoordFrituren} alt="Verantwoord frituren" width={64} height={64} />
            Wij frituren verantwoord.
          </div>
        </div>
        <div className="grid gap-5">
          <Fact label="Waar">
            <Placeholder>[Standplaatsen / evenementen]</Placeholder>
          </Fact>
          <Fact label="Wanneer">
            <Placeholder>[Seizoen en tijden]</Placeholder>
          </Fact>
          <Fact label="Evenement boeken?">
            <a className="underline underline-offset-[3px] hover:text-brick" href={site.phone.href}>
              {site.phone.label}
            </a>
            <br />
            <a className="underline underline-offset-[3px] hover:text-brick" href={site.email.href}>
              {site.email.label}
            </a>
          </Fact>
        </div>
      </SplitLayout>
    </Section>
  );
}

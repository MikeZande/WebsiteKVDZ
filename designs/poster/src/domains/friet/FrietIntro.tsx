import Image from "next/image";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Fact, Placeholder } from "@/shared/ui/Fact";
import { Section } from "@/shared/ui/Section";
import { SplitLayout } from "@/shared/ui/SplitLayout";
import { SectionHeading } from "@/shared/ui/Typography";

const link = "underline decoration-2 underline-offset-4 hover:decoration-mint";

export function FrietIntro() {
  return (
    <Section tone="paper">
      <SplitLayout align="start">
        <div>
          <SectionHeading
            title="Onze friet"
            lead={<Placeholder>[Korte tekst over de friet: aardappelsoort, bereiding, saus- en snackassortiment.]</Placeholder>}
          />
          <div className="mt-8 inline-flex items-center gap-4 border-4 border-ink bg-mint py-3 pl-3 pr-6 text-lg font-bold">
            <span className="grid size-16 place-items-center rounded-full border-[3px] border-ink bg-paper">
              <Image src={images.verantwoordFrituren} alt="" width={48} height={51} />
            </span>
            Wij frituren verantwoord
          </div>
        </div>
        <div className="grid gap-10">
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
      </SplitLayout>
    </Section>
  );
}

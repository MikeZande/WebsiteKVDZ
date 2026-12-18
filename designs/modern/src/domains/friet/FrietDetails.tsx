import Image from "next/image";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Button } from "@/shared/ui/Button";
import { MailIcon, PhoneIcon } from "@/shared/ui/icons";
import { InfoItem, Placeholder } from "@/shared/ui/InfoItem";
import { Section } from "@/shared/ui/Section";
import { Eyebrow, Heading, Lead } from "@/shared/ui/Typography";

export function FrietDetails() {
  return (
    <>
      <Section tone="sand">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Onze friet</Eyebrow>
            <Heading>Vers bereid, verantwoord gefrituurd</Heading>
            <Lead>
              <Placeholder>[Korte tekst over de friet: aardappelsoort, bereiding, saus- en snackassortiment.]</Placeholder>
            </Lead>
            <div className="mt-8 flex items-center gap-4 text-muted">
              <Image src={images.verantwoordFrituren} alt="Keurmerk verantwoord frituren" width={64} height={64} />
              Wij frituren verantwoord.
            </div>
          </div>
          <div className="grid content-start gap-8 lg:col-span-5 lg:col-start-8">
            <InfoItem label="Waar">
              <Placeholder>[Standplaatsen / evenementen]</Placeholder>
            </InfoItem>
            <InfoItem label="Wanneer">
              <Placeholder>[Seizoen en tijden]</Placeholder>
            </InfoItem>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div>
            <Eyebrow>Evenementen</Eyebrow>
            <Heading className="max-w-[16ch]">De frietkraam op uw evenement</Heading>
            <Lead>Bel of mail ons, dan kijken we samen naar de mogelijkheden.</Lead>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={site.phone.href} variant="gold" icon={<PhoneIcon className="size-5" />}>
              Bel ons
            </Button>
            <Button href={site.email.href} variant="outline-light" icon={<MailIcon className="size-5" />}>
              Mail ons
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

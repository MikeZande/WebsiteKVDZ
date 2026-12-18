import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { MailIcon, PhoneIcon } from "@/shared/ui/icons";
import { ArchPhoto } from "@/shared/ui/ArchPhoto";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";
import { ContactMethod } from "./ContactMethod";

export function ContactIntro() {
  return (
    <Section tone="ivory">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="min-w-0">
          <SectionHeading
            title="Neem contact op"
            lead="Vragen over onze oliebollen of friet, of een bestelling plaatsen? Bel of mail ons, wij helpen u graag."
          />
          <div className="mt-8 grid gap-5">
            <ContactMethod href={site.phone.href} label="Telefoon" value={site.phone.label} icon={<PhoneIcon className="size-6" />} />
            <ContactMethod href={site.email.href} label="E-mail" value={site.email.label} icon={<MailIcon className="size-6" />} />
          </div>
        </div>
        <ArchPhoto
          src={images.kraamEvenement}
          alt="Onze kraam op een evenement"
          position="30% center"
          className="mx-auto h-[420px] w-full max-w-[360px]"
        />
      </div>
    </Section>
  );
}

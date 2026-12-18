import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { MailIcon, PhoneIcon } from "@/shared/ui/icons";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { SplitLayout } from "@/shared/ui/SplitLayout";
import { SectionHeading } from "@/shared/ui/Typography";
import { ContactMethod } from "./ContactMethod";

export function ContactIntro() {
  return (
    <Section>
      <SplitLayout align="start">
        <div>
          <SectionHeading
            title="Neem contact op"
            lead="Vragen over onze oliebollen of friet, of een bestelling plaatsen? Bel of mail ons, wij helpen u graag."
          />
          <div className="mt-7 grid gap-3.5">
            <ContactMethod href={site.phone.href} label="Telefoon" value={site.phone.label} icon={<PhoneIcon className="size-[26px]" />} />
            <ContactMethod href={site.email.href} label="E-mail" value={site.email.label} icon={<MailIcon className="size-[26px]" />} />
          </div>
        </div>
        <Photo src={images.kraamEvenement} alt="Onze kraam op een evenement" position="30% center" className="h-full min-h-[340px]" />
      </SplitLayout>
    </Section>
  );
}

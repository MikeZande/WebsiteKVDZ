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
    <Section tone="paper">
      <SplitLayout>
        <div>
          <SectionHeading
            title="Neem contact op"
            lead="Vragen over onze oliebollen of friet, of een bestelling plaatsen? Bel of mail ons, wij helpen u graag."
          />
          <div className="mt-9 grid gap-5">
            <ContactMethod href={site.phone.href} label="Telefoon" value={site.phone.label} icon={<PhoneIcon className="size-6" />} />
            <ContactMethod href={site.email.href} label="E-mail" value={site.email.label} icon={<MailIcon className="size-6" />} />
          </div>
        </div>
        <Photo
          src={images.kraamEvenement}
          alt="Onze kraam op een evenement"
          tilt="left"
          position="30% center"
          className="aspect-[4/3] w-full"
        />
      </SplitLayout>
    </Section>
  );
}

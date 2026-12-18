import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Fact, Placeholder } from "@/shared/ui/Fact";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";
import { dordrecht } from "./info";
import { OpeningHoursTable } from "./OpeningHoursTable";

const link = "underline underline-offset-[3px] hover:text-brick";

export function OpeningHoursSection() {
  return (
    <Section>
      <SectionHeading title="Openingstijden" lead={`${dordrecht.season}. De dagelijkse tijden volgen nog.`} />
      <OpeningHoursTable />
      <div className="mt-7 grid gap-5 md:grid-cols-3">
        <Fact label="Locatie">{dordrecht.location}</Fact>
        <Fact label="Voorbestellen">
          <a className={link} href={site.phone.href}>
            {site.phone.label}
          </a>
          <br />
          <a className={link} href={site.email.href}>
            {site.email.label}
          </a>
        </Fact>
        <Fact label="Betalen">
          <Placeholder>[Pinnen / contant]</Placeholder>
        </Fact>
      </div>
      <Photo src={images.team} alt="Ons team achter de toonbank" className="mt-9 h-[280px]" />
    </Section>
  );
}

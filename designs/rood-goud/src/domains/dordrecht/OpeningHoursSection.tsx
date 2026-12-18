import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Fact, Placeholder } from "@/shared/ui/Fact";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";
import { dordrecht } from "./info";
import { OpeningHoursTable } from "./OpeningHoursTable";

const link = "underline decoration-gold decoration-2 underline-offset-4 hover:text-carmine";

export function OpeningHoursSection() {
  return (
    <Section tone="ivory">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading title="Openingstijden" lead={`${dordrecht.season}. De dagelijkse tijden volgen nog.`} />
          <OpeningHoursTable />
        </div>
        <div className="grid content-start gap-8 lg:pt-4">
          <Photo src={images.team} alt="Ons team achter de toonbank" className="h-[260px]" position="60% center" />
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
      </div>
    </Section>
  );
}

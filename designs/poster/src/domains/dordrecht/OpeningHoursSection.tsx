import { site } from "@/shared/config/site";
import { Fact, Placeholder } from "@/shared/ui/Fact";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";
import { dordrecht } from "./info";
import { OpeningHoursTable } from "./OpeningHoursTable";

const link = "underline decoration-2 underline-offset-4 hover:decoration-mint";

export function OpeningHoursSection() {
  return (
    <Section tone="paper">
      <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <div>
          <SectionHeading title="Openingstijden" lead={`${dordrecht.season}. De dagelijkse tijden volgen nog.`} />
          <OpeningHoursTable />
        </div>
        <div className="grid gap-10 lg:pt-4">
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

import { site } from "@/shared/config/site";
import { Fact, Placeholder } from "@/shared/ui/Fact";
import { Section } from "@/shared/ui/Section";
import { TextLink } from "@/shared/ui/TextLink";
import { Lead, SectionTitle } from "@/shared/ui/Typography";
import { dordrecht } from "./info";
import { OpeningHoursTable } from "./OpeningHoursTable";

export function OpeningHoursSection() {
  return (
    <Section>
      <div className="grid gap-14 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-4">
          <SectionTitle>Openingstijden</SectionTitle>
          <Lead className="mt-5">{dordrecht.season}. De dagelijkse tijden volgen nog.</Lead>
          <div className="mt-12 grid gap-8">
            <Fact label="Locatie">{dordrecht.location}</Fact>
            <Fact label="Voorbestellen">
              <TextLink href={site.phone.href}>{site.phone.label}</TextLink>
              <br />
              <TextLink href={site.email.href}>{site.email.label}</TextLink>
            </Fact>
            <Fact label="Betalen">
              <Placeholder>[Pinnen / contant]</Placeholder>
            </Fact>
          </div>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <OpeningHoursTable />
        </div>
      </div>
    </Section>
  );
}

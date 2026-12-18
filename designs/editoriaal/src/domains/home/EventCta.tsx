import { Button } from "@/shared/ui/Button";
import { Section } from "@/shared/ui/Section";
import { Lead, SectionTitle } from "@/shared/ui/Typography";

export function EventCta() {
  return (
    <Section>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <SectionTitle className="md:col-span-7 md:text-[clamp(3rem,6vw,5rem)]">Een kraam op uw evenement?</SectionTitle>
        <div className="md:col-span-4 md:col-start-9">
          <Lead>Neem contact op voor de mogelijkheden voor uw kermis, markt of feest.</Lead>
          <Button href="/contact" className="mt-8">
            Naar contact
          </Button>
        </div>
      </div>
    </Section>
  );
}

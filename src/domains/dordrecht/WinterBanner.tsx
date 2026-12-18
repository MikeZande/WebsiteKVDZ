import { dordrecht } from "./info";
import { InlineLink } from "@/shared/ui/InlineLink";
import { Lead, SectionTitle } from "@/shared/ui/Typography";
import { Section } from "@/shared/ui/Section";

type Props = {
  title: string;
  children: React.ReactNode;
};

/** Verwijzing naar de winterkraam in Dordrecht, op meerdere pagina's te gebruiken. */
export function WinterBanner({ title, children }: Props) {
  return (
    <Section className="py-14">
      <SectionTitle>{title}</SectionTitle>
      <Lead>
        {children} <InlineLink href={dordrecht.href}>Bekijk de openingstijden</InlineLink>
      </Lead>
    </Section>
  );
}

import { Button } from "@/shared/ui/Button";
import { GoldFrame } from "@/shared/ui/GoldFrame";
import { Section } from "@/shared/ui/Section";
import { Label, Lead, SectionTitle } from "@/shared/ui/Typography";
import { dordrecht } from "./info";

type Props = {
  title: string;
  children: React.ReactNode;
};

/** Verwijzing naar de winterkraam in Dordrecht, op meerdere pagina's te gebruiken. */
export function WinterBanner({ title, children }: Props) {
  return (
    <Section tone="wine" className="py-16 md:py-20">
      <GoldFrame className="mx-auto max-w-4xl" innerClassName="px-6 py-10 text-center md:px-14">
        <Label>Winterkraam</Label>
        <SectionTitle className="mt-3">{title}</SectionTitle>
        <Lead className="mx-auto">{children}</Lead>
        <Button href={dordrecht.href} variant="outline" className="mt-8">
          Bekijk de openingstijden
        </Button>
      </GoldFrame>
    </Section>
  );
}

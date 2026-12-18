import { Button } from "@/shared/ui/Button";
import { Section } from "@/shared/ui/Section";
import { Eyebrow, Heading, Lead } from "@/shared/ui/Typography";
import { dordrecht } from "./info";

type Props = { title: string; text: string };

/** Verwijzing naar de winterkraam in Dordrecht, op meerdere pagina's te gebruiken. */
export function DordrechtBand({ title, text }: Props) {
  return (
    <Section tone="red" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border-[40px] border-gold/25" />
      <div className="relative flex flex-wrap items-end justify-between gap-10">
        <div>
          <Eyebrow>Winterkraam</Eyebrow>
          <Heading className="max-w-[18ch]">{title}</Heading>
          <Lead>{text}</Lead>
        </div>
        <Button href={dordrecht.href} variant="gold">
          Bekijk de openingstijden
        </Button>
      </div>
    </Section>
  );
}

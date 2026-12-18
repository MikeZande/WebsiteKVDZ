import { Section } from "@/shared/ui/Section";
import { TextLink } from "@/shared/ui/TextLink";
import { dordrecht } from "./info";

type Props = {
  title: string;
  children: React.ReactNode;
};

/** Verwijzing naar de winterkraam in Dordrecht, op meerdere pagina's te gebruiken. */
export function WinterBanner({ title, children }: Props) {
  return (
    <Section tone="ink">
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.04] text-paper">{title}</h2>
        </div>
        <div className="text-lg text-mist md:col-span-4 md:col-start-9">
          <p>{children}</p>
          <TextLink href={dordrecht.href} className="mt-6 inline-block text-paper">
            Bekijk de openingstijden
          </TextLink>
        </div>
      </div>
    </Section>
  );
}

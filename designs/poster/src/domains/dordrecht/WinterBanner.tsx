import { dordrecht } from "./info";
import { Button } from "@/shared/ui/Button";
import { SnowflakeIcon } from "@/shared/ui/icons";
import { Section } from "@/shared/ui/Section";
import { Sticker } from "@/shared/ui/Sticker";
import { SectionTitle } from "@/shared/ui/Typography";

type Props = {
  title: string;
  children: React.ReactNode;
};

/** Verwijzing naar de winterkraam in Dordrecht, op meerdere pagina's te gebruiken. */
export function WinterBanner({ title, children }: Props) {
  return (
    <Section tone="mint" className="overflow-hidden">
      <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
        <div aria-hidden className="hidden md:block">
          <Sticker tone="mustard" wobble large>
            <SnowflakeIcon className="mx-auto size-14 md:size-20" />
          </Sticker>
        </div>
        <div>
          <SectionTitle>{title}</SectionTitle>
          <p className="mt-5 max-w-[56ch] text-lg font-medium md:text-xl">{children}</p>
          <Button href={dordrecht.href} variant="ink" className="mt-8">
            Bekijk de openingstijden
          </Button>
        </div>
      </div>
    </Section>
  );
}

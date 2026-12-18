import { Button } from "@/shared/ui/Button";
import { Section } from "@/shared/ui/Section";
import { Eyebrow } from "@/shared/ui/Typography";

export function StoryTeaser() {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Eyebrow>Ons verhaal</Eyebrow>
        </div>
        <div className="lg:col-span-9">
          <p className="font-display text-[clamp(30px,4vw,52px)] font-semibold leading-[1.1] tracking-tight">
            De baktechniek is door de jaren heen gemoderniseerd. Het geheim van goed gebak is hetzelfde gebleven:{" "}
            <span className="text-red">dagvers, met goede ingrediënten.</span>
          </p>
          <Button href="/ons-verhaal" variant="ink" className="mt-10">
            Lees ons verhaal
          </Button>
        </div>
      </div>
    </Section>
  );
}

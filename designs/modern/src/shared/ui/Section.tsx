import { cn } from "@/shared/lib/cn";
import { Container } from "./Container";

export type Tone = "paper" | "sand" | "ink" | "red";

const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  sand: "bg-sand text-ink",
  ink: "bg-ink text-white",
  red: "bg-red-deep text-white",
};

type Props = {
  id?: string;
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
};

/** Pagina-sectie. Donkere tonen zetten data-dark, zodat koppen en teksten meekleuren. */
export function Section({ id, tone = "paper", children, className }: Props) {
  const dark = tone === "ink" || tone === "red";
  return (
    <section id={id} data-dark={dark || undefined} className={cn("group/section py-20 md:py-28", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

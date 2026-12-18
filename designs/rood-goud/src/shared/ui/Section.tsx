import { cn } from "@/shared/lib/cn";
import { Container } from "./Container";

export type Tone = "ivory" | "wine" | "carmine";

type Props = {
  id?: string;
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
};

const tones: Record<Tone, string> = {
  ivory: "bg-ivory text-ink",
  wine: "bg-wine-900 text-ivory",
  carmine:
    "bg-carmine bg-[radial-gradient(ellipse_at_top,var(--color-carmine-light),transparent_65%)] text-ivory",
};

/**
 * Pagina-sectie. De toon bepaalt achtergrond en tekstkleur; koppen en
 * lijsten lezen de toon via data-tone en passen hun kleur daarop aan.
 */
export function Section({ id, tone = "ivory", children, className }: Props) {
  return (
    <section
      id={id}
      data-tone={tone === "ivory" ? "light" : "dark"}
      className={cn("group/tone py-20 md:py-24", tones[tone], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

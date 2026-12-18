import { cn } from "@/shared/lib/cn";
import { Container } from "./Container";

export type Tone = "paper" | "mustard" | "mint" | "ink";

export const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  mustard: "bg-mustard text-ink",
  mint: "bg-mint text-ink",
  ink: "bg-ink text-paper [&_:focus-visible]:outline-mustard",
};

type Props = {
  id?: string;
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
};

/** Pagina-sectie als een vlak op de poster, gescheiden door een dikke zwarte lijn. */
export function Section({ id, tone = "paper", children, className }: Props) {
  return (
    <section id={id} className={cn("scroll-mt-28 border-t-4 border-ink py-16 md:py-24", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

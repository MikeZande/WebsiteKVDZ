import { cn } from "@/shared/lib/cn";
import { Container } from "./Container";

type Props = {
  id?: string;
  children: React.ReactNode;
  /** paper: lichte basis, sand: iets warmer vlak, ink: nachtblauw vlak met lichte tekst. */
  tone?: "paper" | "sand" | "ink";
  className?: string;
};

const tones = {
  paper: "bg-paper text-ink",
  sand: "bg-paper-deep text-ink",
  ink: "bg-ink text-paper",
};

export function Section({ id, children, tone = "paper", className }: Props) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-20 md:py-28", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

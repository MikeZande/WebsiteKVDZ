import { cn } from "@/shared/lib/cn";
import { Container } from "./Container";

type Props = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * Pagina-sectie op de crèmekleurige achtergrond. Elke sectie krijgt een dun
 * lijntje erboven, behalve de eerste in <main>.
 */
export function Section({ id, children, className }: Props) {
  return (
    <section id={id} className={cn("border-t border-line py-[76px] first-of-type:border-t-0", className)}>
      <Container>{children}</Container>
    </section>
  );
}

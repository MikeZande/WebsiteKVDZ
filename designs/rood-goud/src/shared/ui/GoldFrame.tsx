import { cn } from "@/shared/lib/cn";
import { Diamond } from "./Ornament";

type Props = {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
};

/** Dubbel goudkader met ruitjes in de hoeken, zoals op een oud emaille bord. */
export function GoldFrame({ children, className, innerClassName }: Props) {
  return (
    <div className={cn("relative border-2 border-gold p-1.5", className)}>
      <Diamond className="absolute -left-[6px] -top-[6px]" />
      <Diamond className="absolute -right-[6px] -top-[6px]" />
      <Diamond className="absolute -bottom-[6px] -left-[6px]" />
      <Diamond className="absolute -bottom-[6px] -right-[6px]" />
      <div className={cn("h-full border border-gold/60", innerClassName)}>{children}</div>
    </div>
  );
}

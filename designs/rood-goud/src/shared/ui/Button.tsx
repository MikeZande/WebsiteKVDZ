import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "outline";
  className?: string;
};

const variants = {
  gold: "border-gold-dark bg-linear-to-b from-gold-light via-gold to-gold-dark text-wine-950 hover:from-gold-pale hover:via-gold-light hover:to-gold",
  outline: "border-gold text-gold-pale hover:bg-gold hover:text-wine-950",
};

export function Button({ href, children, variant = "gold", className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-block border-2 px-8 py-3.5 font-engraved text-sm font-bold uppercase tracking-[0.18em] shadow-plaque transition-colors",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

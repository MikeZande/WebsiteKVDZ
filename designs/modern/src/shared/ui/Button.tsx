import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type Variant = "red" | "gold" | "ink" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  red: "bg-red text-white hover:bg-red-deep",
  gold: "bg-gold text-ink hover:bg-gold-soft",
  ink: "bg-ink text-white hover:bg-ink-soft",
  outline: "border-2 border-ink/15 text-ink hover:border-ink",
  "outline-light": "border-2 border-white/30 text-white hover:border-white",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: React.ReactNode;
  className?: string;
};

/** Knop als link. Interne paden via next/link, tel: en mailto: als gewone link. */
export function Button({ href, children, variant = "red", icon, className }: Props) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-base font-semibold transition-colors",
    variants[variant],
    className,
  );
  const content = (
    <>
      {icon}
      {children}
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}

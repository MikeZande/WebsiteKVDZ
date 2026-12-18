import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  /** ink: donkere knop op licht vlak, light: lichte knop op donker vlak. */
  variant?: "ink" | "light";
  className?: string;
};

const variants = {
  ink: "bg-ink text-paper hover:bg-ink-soft",
  light: "bg-paper text-ink hover:bg-sugar",
};

export function Button({ href, children, variant = "ink", className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

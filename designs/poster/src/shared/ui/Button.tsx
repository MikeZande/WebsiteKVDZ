import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "ink" | "mustard" | "onDark";
  className?: string;
};

const variants = {
  ink: "border-ink bg-ink text-mustard shadow-hard hover:shadow-hard-lg",
  mustard: "border-ink bg-mustard text-ink shadow-hard hover:shadow-hard-lg hover:bg-mustard-deep",
  onDark: "border-mustard bg-mustard text-ink shadow-hard-paper hover:bg-mustard-deep",
};

export function Button({ href, children, variant = "mustard", className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-block border-4 px-6 py-3 font-display text-xl uppercase tracking-[0.04em] transition motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-x-1 motion-safe:active:translate-y-1 active:shadow-none",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

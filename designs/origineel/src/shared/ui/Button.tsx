import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "brick";
  className?: string;
};

const variants = {
  gold: "bg-gold text-brick-dark hover:bg-gold-light",
  brick: "bg-brick text-white hover:bg-brick-dark",
};

export function Button({ href, children, variant = "gold", className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-block rounded-full px-7 py-3.5 font-sans text-base font-bold shadow-[0_6px_16px_rgba(60,20,10,.25)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(60,20,10,.3)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

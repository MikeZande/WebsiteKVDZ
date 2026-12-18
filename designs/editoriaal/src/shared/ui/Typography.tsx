import { cn } from "@/shared/lib/cn";

/** Klein label boven een kop, met een kort accentlijntje ervoor. */
export function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold uppercase tracking-kicker text-crust-deep before:h-px before:w-8 before:bg-current before:content-['']",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  as: Tag = "h2",
  className,
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag className={cn("font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.04] tracking-[-0.01em]", className)}>
      {children}
    </Tag>
  );
}

export function Lead({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("max-w-[52ch] text-lg leading-relaxed text-muted", className)}>{children}</p>;
}

import { cn } from "@/shared/lib/cn";

/** Klein label boven een kop, met een gouden streepje ervoor. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-red group-data-dark/section:text-gold",
        className,
      )}
    >
      <span aria-hidden className="h-0.5 w-6 rounded-full bg-gold" />
      {children}
    </p>
  );
}

export function Heading({
  children,
  as: Tag = "h2",
  className,
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "font-display font-bold leading-[1.02] tracking-tight text-balance",
        Tag === "h1" ? "text-[clamp(44px,7vw,88px)]" : "text-[clamp(34px,4.6vw,56px)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Lead({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("mt-6 max-w-[56ch] text-lg leading-relaxed text-muted group-data-dark/section:text-white/75", className)}>
      {children}
    </p>
  );
}

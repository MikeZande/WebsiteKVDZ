import { cn } from "@/shared/lib/cn";
import { Ornament } from "./Ornament";

/** Koptekst die zich aanpast aan de toon van de omliggende sectie. */
export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.15] text-gold-pale group-data-[tone=light]/tone:text-carmine",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("mt-4 max-w-[60ch] text-lg text-ivory/85 group-data-[tone=light]/tone:text-ink-soft", className)}>
      {children}
    </p>
  );
}

type HeadingProps = {
  title: string;
  lead?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
};

/** Titel met gegraveerd ornament eronder, optioneel met inleidende tekst. */
export function SectionHeading({ title, lead, align = "left", className }: HeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn(centered && "mx-auto text-center", className)}>
      <SectionTitle>{title}</SectionTitle>
      <Ornament className={cn("mt-3", centered ? "mx-auto" : "-ml-1")} />
      {lead ? <Lead className={cn(centered && "mx-auto")}>{lead}</Lead> : null}
    </div>
  );
}

/** Klein gegraveerd label in kapitalen. */
export function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "block font-engraved text-xs font-bold uppercase tracking-[0.2em] text-gold group-data-[tone=light]/tone:text-gold-dark",
        className,
      )}
    >
      {children}
    </span>
  );
}

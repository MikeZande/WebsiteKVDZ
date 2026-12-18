import { cn } from "@/shared/lib/cn";

export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "font-display text-[clamp(2.5rem,6vw,4.25rem)] uppercase leading-[0.95] tracking-[0.01em] text-balance",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("mt-5 max-w-[56ch] text-lg font-medium md:text-xl", className)}>{children}</p>;
}

export function SectionHeading({ title, lead }: { title: string; lead?: React.ReactNode }) {
  return (
    <>
      <SectionTitle>{title}</SectionTitle>
      {lead ? <Lead>{lead}</Lead> : null}
    </>
  );
}

/** Klein zwart labeltje, als een stukje tape op een poster. */
export function Tag({
  children,
  tone = "ink",
  className,
}: {
  children: React.ReactNode;
  tone?: "ink" | "mustard";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block -rotate-2 px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em]",
        tone === "ink" ? "bg-ink text-mustard" : "bg-mustard text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}

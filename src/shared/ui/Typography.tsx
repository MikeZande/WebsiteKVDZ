import { cn } from "@/shared/lib/cn";

export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cn("mb-3.5 font-serif text-4xl font-bold leading-tight text-brick", className)}>{children}</h2>;
}

export function Lead({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("max-w-[60ch] text-lg text-muted", className)}>{children}</p>;
}

export function SectionHeading({ title, lead }: { title: string; lead?: React.ReactNode }) {
  return (
    <>
      <SectionTitle>{title}</SectionTitle>
      {lead ? <Lead>{lead}</Lead> : null}
    </>
  );
}

import { cn } from "@/shared/lib/cn";

export function Fact({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-card bg-sugar px-6 py-[22px] shadow-card", className)}>
      <b className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.14em] text-gold">{label}</b>
      {children}
    </div>
  );
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="italic text-muted">{children}</span>;
}

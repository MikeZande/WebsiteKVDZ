import { cn } from "@/shared/lib/cn";

/** Los gegeven met label, gescheiden door een dunne lijn erboven. Geen kaart: niet klikbaar. */
export function Fact({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("border-t border-current/20 pt-5", className)}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-kicker text-muted">{label}</p>
      <div className="text-lg leading-snug">{children}</div>
    </div>
  );
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="italic text-muted">{children}</span>;
}

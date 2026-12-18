import { cn } from "@/shared/lib/cn";

/** Niet-klikbaar gegeven: label met waarde, gescheiden door een lijn erboven. */
export function InfoItem({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("border-t-2 border-ink/10 pt-5 group-data-dark/section:border-white/20", className)}>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-red group-data-dark/section:text-gold">{label}</p>
      <div className="text-lg">{children}</div>
    </div>
  );
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="italic text-muted group-data-dark/section:text-white/60">{children}</span>;
}

export const textLink =
  "font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:text-red group-data-dark/section:hover:text-gold";

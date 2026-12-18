import { cn } from "@/shared/lib/cn";
import { Label } from "./Typography";

/** Los gegeven met een label, afgezet met een gouden lijn erboven. Geen kaart: niet klikbaar. */
export function Fact({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("border-t-2 border-gold pt-4", className)}>
      <Label className="mb-2">{label}</Label>
      <div className="text-lg">{children}</div>
    </div>
  );
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="italic opacity-75">{children}</span>;
}

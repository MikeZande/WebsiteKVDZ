import { cn } from "@/shared/lib/cn";
import { Tag } from "./Typography";

/** Los gegeven met een labeltje erboven. Geen kaart: niet klikbaar. */
export function Fact({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("border-t-4 border-ink pt-4", className)}>
      <Tag>{label}</Tag>
      <div className="mt-3 text-lg font-medium">{children}</div>
    </div>
  );
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="italic opacity-75">{children}</span>;
}

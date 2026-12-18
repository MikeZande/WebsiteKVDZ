import { cn } from "@/shared/lib/cn";

type Item = { term: string; description: string };

/** Genummerde lijst met termen en uitleg, als een menukaart in een tijdschrift. */
export function DefinitionList({ items, className }: { items: readonly Item[]; className?: string }) {
  return (
    <dl className={cn("border-t border-line", className)}>
      {items.map((item, i) => (
        <div key={item.term} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line py-7 md:grid-cols-[4rem_1fr]">
          <span aria-hidden className="pt-2 text-xs font-semibold tabular-nums tracking-kicker text-crust-deep">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <dt className="font-display text-3xl leading-tight md:text-4xl">{item.term}</dt>
            <dd className="mt-2 max-w-[48ch] text-muted">{item.description}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

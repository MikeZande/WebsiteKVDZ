import { cn } from "@/shared/lib/cn";

type Item = { term: string; description: string };

/** Lijst als op een menubord: term in sierletter, uitleg eronder, gouden stippellijn ertussen. */
export function DefinitionList({ items, className }: { items: Item[]; className?: string }) {
  return (
    <dl className={cn("grid gap-6", className)}>
      {items.map((item) => (
        <div key={item.term} className="border-b border-dashed border-gold/60 pb-6 last:border-b-0 last:pb-0">
          <dt className="font-display text-[26px] font-bold leading-tight text-gold-pale group-data-[tone=light]/tone:text-carmine">
            {item.term}
          </dt>
          <dd className="mt-1.5 text-[17px] text-ivory/85 group-data-[tone=light]/tone:text-ink-soft">
            {item.description}
          </dd>
        </div>
      ))}
    </dl>
  );
}

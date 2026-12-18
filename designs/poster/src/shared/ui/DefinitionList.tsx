import { cn } from "@/shared/lib/cn";

type Item = { term: string; description: string };

/** Lijst met termen en uitleg, met dikke lijnen ertussen. */
export function DefinitionList({ items, className }: { items: Item[]; className?: string }) {
  return (
    <dl className={cn("border-t-4 border-ink", className)}>
      {items.map((item) => (
        <div key={item.term} className="border-b-4 border-ink py-5">
          <dt className="font-display text-3xl uppercase leading-none tracking-[0.01em]">{item.term}</dt>
          <dd className="mt-2 text-lg font-medium">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

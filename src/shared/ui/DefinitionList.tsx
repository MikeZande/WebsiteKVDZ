import { cn } from "@/shared/lib/cn";

type Item = { term: string; description: string };

/** Eenvoudige lijst met termen en uitleg, gescheiden door dunne lijnen. */
export function DefinitionList({ items, className }: { items: Item[]; className?: string }) {
  return (
    <dl className={cn("border-t border-line-strong", className)}>
      {items.map((item) => (
        <div key={item.term} className="border-b border-line-strong py-5">
          <dt className="text-2xl text-brick">{item.term}</dt>
          <dd className="mt-1 font-sans text-[17px] text-muted">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";
import { SplitLayout } from "@/shared/ui/SplitLayout";
import { products } from "./products";

/** Het aanbod als een krijtbord-menu aan de kraam. */
export function OliebollenMenu() {
  return (
    <Section tone="paper">
      <SplitLayout>
        <div>
          <SectionHeading title="Onze oliebollen" lead="Een greep uit wat u bij onze kraam vindt." />
        </div>
        <dl className="border-4 border-ink bg-ink p-7 text-paper shadow-[10px_10px_0_0_var(--color-mustard)] md:-rotate-1 md:p-10">
          {products.map((item, i) => (
            <div key={item.term} className={i ? "mt-7 border-t-2 border-dashed border-paper/40 pt-7" : undefined}>
              <dt className="font-display text-[clamp(2rem,4vw,3rem)] uppercase leading-none text-mustard">{item.term}</dt>
              <dd className="mt-2 text-lg font-medium">{item.description}</dd>
            </div>
          ))}
        </dl>
      </SplitLayout>
    </Section>
  );
}

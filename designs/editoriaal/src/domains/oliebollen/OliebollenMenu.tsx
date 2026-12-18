import { DefinitionList } from "@/shared/ui/DefinitionList";
import { Section } from "@/shared/ui/Section";
import { Lead, SectionTitle } from "@/shared/ui/Typography";
import { products } from "./products";

export function OliebollenMenu() {
  return (
    <Section>
      <div className="grid gap-12 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-4">
          <SectionTitle>Onze oliebollen</SectionTitle>
          <Lead className="mt-5">Een greep uit wat u bij onze kraam vindt.</Lead>
        </div>
        <DefinitionList items={products} className="md:col-span-7 md:col-start-6" />
      </div>
    </Section>
  );
}

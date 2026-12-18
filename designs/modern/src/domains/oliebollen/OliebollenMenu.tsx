import { images } from "@/shared/config/images";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { Eyebrow, Heading } from "@/shared/ui/Typography";
import { products } from "./products";

export function OliebollenMenu() {
  return (
    <Section tone="sand">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <Photo src={images.gebakkraam} alt="Onze gebakkraam" className="h-[340px] lg:col-span-5 lg:h-[480px]" />
        <div className="lg:col-span-7 lg:pl-8">
          <Eyebrow>Op de kaart</Eyebrow>
          <Heading>Wat u bij onze kraam vindt</Heading>
          <ol className="mt-10">
            {products.map((product, index) => (
              <li key={product.term} className="grid grid-cols-[auto_1fr] gap-x-6 border-t-2 border-ink/10 py-7">
                <span className="font-display text-lg font-bold text-red">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-3xl font-bold tracking-tight">{product.term}</h3>
                  <p className="mt-2 text-lg text-muted">{product.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

import { images } from "@/shared/config/images";
import { ArchPhoto } from "@/shared/ui/ArchPhoto";
import { DefinitionList } from "@/shared/ui/DefinitionList";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";
import { products } from "./products";

export function OliebollenMenu() {
  return (
    <Section tone="ivory">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <ArchPhoto
          src={images.oliebollen}
          alt="Versgebakken oliebollen met poedersuiker"
          position="30% center"
          className="mx-auto h-[420px] w-full max-w-[400px]"
        />
        <div>
          <SectionHeading title="Onze oliebollen" lead="Een greep uit wat u bij onze kraam vindt." />
          <DefinitionList items={products} className="mt-8" />
        </div>
      </div>
    </Section>
  );
}

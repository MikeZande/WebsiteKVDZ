import { images } from "@/shared/config/images";
import { DefinitionList } from "@/shared/ui/DefinitionList";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/Typography";
import { SplitLayout } from "@/shared/ui/SplitLayout";
import { products } from "./products";

export function OliebollenMenu() {
  return (
    <Section>
      <SplitLayout>
        <Photo
          src={images.oliebollen}
          alt="Versgebakken oliebollen met poedersuiker"
          className="h-full min-h-[340px]"
          position="30% center"
        />
        <div>
          <SectionHeading title="Onze oliebollen" lead="Een greep uit wat u bij onze kraam vindt." />
          <DefinitionList items={products} className="mt-7" />
        </div>
      </SplitLayout>
    </Section>
  );
}

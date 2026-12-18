import type { Metadata } from "next";
import { FrietIntro } from "@/domains/friet/FrietIntro";
import { images } from "@/shared/config/images";
import { PageHero } from "@/shared/ui/PageHero";

export const metadata: Metadata = { title: "Friet" };

export default function FrietPage() {
  return (
    <>
      <PageHero
        title="Verse friet uit onze eigen kraam"
        image={{ src: images.friet, alt: "Verse friet in de bak van onze frietkraam" }}
      />
      <FrietIntro />
    </>
  );
}

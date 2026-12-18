import type { Metadata } from "next";
import { FrietDetails } from "@/domains/friet/FrietDetails";
import { images } from "@/shared/config/images";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "Friet",
  description: "Verse friet uit onze eigen frietkraam, verantwoord gefrituurd.",
};

export default function FrietPage() {
  return (
    <>
      <PageHeader
        eyebrow="Friet"
        title="Verse friet uit onze eigen kraam"
        intro="Naast oliebollen bakken wij ook friet. Vers bereid in onze eigen frietkraam."
        image={{ src: images.friet, alt: "Verse friet uit onze kraam" }}
      />
      <FrietDetails />
    </>
  );
}

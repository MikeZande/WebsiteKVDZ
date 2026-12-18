import Image from "next/image";
import { images } from "@/shared/config/images";
import { Button } from "@/shared/ui/Button";
import { Section } from "@/shared/ui/Section";

export function EventCta() {
  return (
    <Section tone="ink" className="overflow-hidden">
      <div className="grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] uppercase leading-[0.92] text-mustard text-balance">
            Een kraam op uw evenement?
          </h2>
          <p className="mt-6 max-w-[48ch] text-lg font-medium md:text-xl">
            Neem contact op voor de mogelijkheden voor uw kermis, markt of feest.
          </p>
          <Button href="/contact" variant="onDark" className="mt-9">
            Naar contact
          </Button>
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-[380px] place-items-center rounded-full border-4 border-paper bg-mustard">
          <Image
            src={images.kraamWagen}
            alt="Onze gebakkraam"
            width={300}
            height={201}
            className="h-auto w-[92%] -rotate-3"
          />
        </div>
      </div>
    </Section>
  );
}

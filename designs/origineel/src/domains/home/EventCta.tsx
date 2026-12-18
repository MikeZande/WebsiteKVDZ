import { asset } from "@/shared/lib/asset";
import { images } from "@/shared/config/images";
import { Button } from "@/shared/ui/Button";
import { Container } from "@/shared/ui/Container";

export function EventCta() {
  return (
    <section
      className="bg-cover bg-center py-[76px] text-center text-white"
      style={{ backgroundImage: `linear-gradient(rgba(60,18,8,.85), rgba(60,18,8,.85)), url("${asset(images.friet)}")` }}
    >
      <Container>
        <h2 className="mb-3.5 font-serif text-4xl font-bold leading-tight">Een kraam op uw evenement?</h2>
        <p className="mx-auto mb-7 max-w-[60ch] text-lg text-[#f0d9bf]">
          Neem contact op voor de mogelijkheden voor uw kermis, markt of feest.
        </p>
        <Button href="/contact">Naar contact</Button>
      </Container>
    </section>
  );
}

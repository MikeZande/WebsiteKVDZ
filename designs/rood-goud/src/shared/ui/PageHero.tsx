import { asset } from "@/shared/lib/asset";
import { Container } from "./Container";
import { GoldFrame } from "./GoldFrame";
import { Ornament } from "./Ornament";

type Props = {
  title: string;
  image: string;
  description?: React.ReactNode;
};

/** Paginakop: een framed bord in karmijn, voor een donker getinte foto. */
export function PageHero({ title, image, description }: Props) {
  return (
    <div
      className="bg-cover bg-center py-16 md:py-24"
      style={{
        backgroundImage: `linear-gradient(rgba(31,7,10,.78), rgba(31,7,10,.9)), url("${asset(image)}")`,
      }}
    >
      <Container>
        <GoldFrame
          className="mx-auto max-w-3xl bg-carmine shadow-plaque"
          innerClassName="bg-[radial-gradient(ellipse_at_top,var(--color-carmine-light),transparent_70%)] px-6 py-10 text-center md:px-12 md:py-12"
        >
          <h1 className="font-display text-[clamp(32px,5vw,54px)] font-bold leading-[1.1] text-gold-pale">{title}</h1>
          <Ornament className="mx-auto mt-4" />
          {description ? <p className="mx-auto mt-4 max-w-[52ch] text-lg text-ivory/90">{description}</p> : null}
        </GoldFrame>
      </Container>
    </div>
  );
}

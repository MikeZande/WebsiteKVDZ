import { Container } from "./Container";
import { Photo } from "./Photo";
import { Sticker } from "./Sticker";

type Props = {
  title: string;
  image: string;
  imageAlt: string;
  description?: React.ReactNode;
  sticker?: React.ReactNode;
};

/** Openingsvlak van elke pagina: grote posterletters en een foto in een schuine lijst. */
export function PageHero({ title, image, imageAlt, description, sticker }: Props) {
  return (
    <div className="overflow-hidden bg-mustard">
      <Container className="grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14 md:pb-24 md:pt-20">
        <div>
          <h1 className="font-display text-[clamp(3rem,8.5vw,6.25rem)] uppercase leading-[0.92] tracking-[0.01em] text-balance [text-shadow:4px_4px_0_var(--color-paper)]">
            {title}
          </h1>
          {description ? <p className="mt-7 max-w-[46ch] text-lg font-semibold md:text-xl">{description}</p> : null}
        </div>
        <div className="relative max-lg:max-w-2xl">
          <Photo src={image} alt={imageAlt} tilt="right" priority className="aspect-[4/3] w-full" />
          {sticker ? (
            <div className="absolute -bottom-10 -left-3 lg:-bottom-12 lg:-left-12">
              <Sticker wobble>{sticker}</Sticker>
            </div>
          ) : null}
        </div>
      </Container>
    </div>
  );
}

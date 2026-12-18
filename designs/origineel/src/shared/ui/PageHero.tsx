import { asset } from "@/shared/lib/asset";
import { Container } from "./Container";

type Props = {
  title: string;
  image: string;
  description?: React.ReactNode;
};

export function PageHero({ title, image, description }: Props) {
  return (
    <div
      className="bg-cover bg-center pb-[72px] pt-[84px] text-white"
      style={{
        backgroundImage: `linear-gradient(100deg, rgba(60,18,8,.88), rgba(60,18,8,.3)), url("${asset(image)}")`,
      }}
    >
      <Container>
        <h1 className="font-serif font-bold text-[clamp(34px,5vw,52px)] leading-[1.1]">{title}</h1>
        {description ? <p className="mt-3.5 text-[19px] text-hero">{description}</p> : null}
      </Container>
    </div>
  );
}

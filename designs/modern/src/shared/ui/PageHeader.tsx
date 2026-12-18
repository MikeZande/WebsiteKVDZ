import { Container } from "./Container";
import { Photo } from "./Photo";
import { Eyebrow, Heading } from "./Typography";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: { src: string; alt: string; position?: string };
  children?: React.ReactNode;
};

/** Kop van een subpagina: tekst links, foto rechts. */
export function PageHeader({ eyebrow, title, intro, image, children }: Props) {
  return (
    <div className="pb-16 pt-14 md:pb-24 md:pt-20">
      <Container className="grid items-end gap-10 lg:grid-cols-12">
        <div className={image ? "lg:col-span-6" : "lg:col-span-9"}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading as="h1">{title}</Heading>
          {intro ? <p className="mt-7 max-w-[52ch] text-xl leading-relaxed text-muted">{intro}</p> : null}
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        {image ? (
          <Photo
            src={image.src}
            alt={image.alt}
            position={image.position}
            priority
            className="h-[300px] sm:h-[380px] lg:col-span-6 lg:h-[440px]"
          />
        ) : null}
      </Container>
    </div>
  );
}

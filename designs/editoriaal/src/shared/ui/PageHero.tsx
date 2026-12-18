import { cn } from "@/shared/lib/cn";
import { Container } from "./Container";
import { Photo } from "./Photo";
import { Lead } from "./Typography";

type Props = {
  title: React.ReactNode;
  /** Zonder foto blijft de kop puur typografisch. */
  image?: { src: string; alt: string; position?: string };
  /** Klein label boven de titel, bijvoorbeeld de bovenliggende pagina. */
  kicker?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
};

/** Paginakop: grote titel op het lichte vlak, daaronder een brede foto. */
export function PageHero({ title, image, kicker, description, className }: Props) {
  return (
    <header className={cn("pt-14 md:pt-24", !image && "pb-4", className)}>
      <Container>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            {kicker ? <div className="mb-6">{kicker}</div> : null}
            <h1 className="font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.98] tracking-[-0.02em] text-balance">
              {title}
            </h1>
          </div>
          {description ? (
            <div className="md:col-span-4 md:pb-2">
              <Lead>{description}</Lead>
            </div>
          ) : null}
        </div>
      </Container>
      {image ? (
        <Container className="mt-12 md:mt-16">
          <Photo
            src={image.src}
            alt={image.alt}
            position={image.position}
            priority
            sizes="(min-width: 1240px) 1160px, 100vw"
            className="aspect-[4/3] sm:aspect-[16/9] md:aspect-[980/360]"
          />
        </Container>
      ) : null}
    </header>
  );
}

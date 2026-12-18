import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { Photo } from "./Photo";

type Props = {
  href: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  index: string;
  /** Verhouding van de foto, bijvoorbeeld "aspect-[4/3]". */
  photoClassName?: string;
  position?: string;
  className?: string;
};

/** Klikbare ingang naar een pagina: grote foto met titel eronder. Alleen voor klikbare inhoud. */
export function EntryLink({ href, title, description, image, imageAlt, index, photoClassName, position, className }: Props) {
  return (
    <Link href={href} className={cn("group block", className)}>
      <div className="overflow-hidden">
        <Photo
          src={image}
          alt={imageAlt}
          position={position}
          className={cn(
            "aspect-[4/3] transition-transform duration-700 ease-soft motion-safe:group-hover:scale-[1.03]",
            photoClassName,
          )}
        />
      </div>
      <div className="mt-6 flex items-baseline gap-4">
        <span aria-hidden className="text-xs font-semibold tabular-nums tracking-kicker text-crust-deep">
          {index}
        </span>
        <div>
          <h3 className="font-display text-4xl leading-none decoration-crust decoration-1 underline-offset-[6px] group-hover:underline md:text-5xl">
            {title}
          </h3>
          <p className="mt-3 max-w-[42ch] text-muted">{description}</p>
        </div>
      </div>
    </Link>
  );
}

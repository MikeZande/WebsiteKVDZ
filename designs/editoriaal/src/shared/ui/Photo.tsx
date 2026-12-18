import Image from "next/image";
import { cn } from "@/shared/lib/cn";

type Props = {
  src: string;
  alt: string;
  /** Tailwind-klassen voor de verhouding of hoogte, bijvoorbeeld "aspect-[4/5]". */
  className?: string;
  /** CSS object-position, bijvoorbeeld "30% center". */
  position?: string;
  sizes?: string;
  priority?: boolean;
};

/** Foto die zijn vlak vult. De verhouding komt van de aanroeper. */
export function Photo({ src, alt, className, position = "center", sizes = "(min-width: 768px) 60vw, 100vw", priority }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-paper-deep", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

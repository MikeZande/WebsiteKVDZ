import Image from "next/image";
import { cn } from "@/shared/lib/cn";

type Props = {
  src: string;
  alt: string;
  className?: string;
  position?: string;
  priority?: boolean;
  sizes?: string;
};

/** Foto in een afgerond kader. De hoogte komt van className. */
export function Photo({ src, alt, className, position = "center", priority, sizes = "(min-width: 1024px) 50vw, 100vw" }: Props) {
  return (
    <div className={cn("relative overflow-hidden rounded-tile bg-sand", className)}>
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}

import Image from "next/image";
import { cn } from "@/shared/lib/cn";

type Props = {
  src: string;
  alt: string;
  position?: string;
  tilt?: "left" | "right" | "none";
  priority?: boolean;
  className?: string;
};

const tilts = { left: "md:-rotate-2", right: "md:rotate-2", none: "" };

/** Foto in een vette zwarte lijst met harde schaduw. Geef de hoogte mee via className. */
export function Photo({ src, alt, position = "center", tilt = "none", priority, className }: Props) {
  return (
    <div className={cn("relative overflow-hidden border-4 border-ink bg-ink shadow-hard-lg", tilts[tilt], className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

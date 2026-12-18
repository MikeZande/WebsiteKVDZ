import { asset } from "@/shared/lib/asset";
import { cn } from "@/shared/lib/cn";

type Props = {
  src: string;
  alt: string;
  position?: string;
  className?: string;
};

/** Foto met een boogvormige bovenkant en goudrand, als het raam van een kermiswagen. */
export function ArchPhoto({ src, alt, position = "center", className }: Props) {
  return (
    <div className={cn("rounded-t-full border-2 border-gold p-1.5 shadow-plaque", className)}>
      <div
        role="img"
        aria-label={alt}
        className="h-full min-h-[280px] rounded-t-full bg-cover"
        style={{ backgroundImage: `url("${asset(src)}")`, backgroundPosition: position }}
      />
    </div>
  );
}

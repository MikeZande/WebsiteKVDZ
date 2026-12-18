import { asset } from "@/shared/lib/asset";
import { cn } from "@/shared/lib/cn";

type Props = {
  src: string;
  alt: string;
  position?: string;
  className?: string;
};

export function Photo({ src, alt, position = "center", className }: Props) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("min-h-[280px] rounded-card bg-cover shadow-lift", className)}
      style={{ backgroundImage: `url("${asset(src)}")`, backgroundPosition: position }}
    />
  );
}

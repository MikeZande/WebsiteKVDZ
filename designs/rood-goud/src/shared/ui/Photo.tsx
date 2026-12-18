import { asset } from "@/shared/lib/asset";
import { cn } from "@/shared/lib/cn";

type Props = {
  src: string;
  alt: string;
  position?: string;
  className?: string;
};

/** Brede foto in een smalle goudlijst. */
export function Photo({ src, alt, position = "center", className }: Props) {
  return (
    <div className={cn("border-2 border-gold p-1.5 shadow-plaque", className)}>
      <div
        role="img"
        aria-label={alt}
        className="h-full min-h-[240px] bg-cover"
        style={{ backgroundImage: `url("${asset(src)}")`, backgroundPosition: position }}
      />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name}, naar de voorpagina`} className="flex items-center gap-3 rounded-full">
      <Image
        src={images.logoShield}
        alt=""
        width={176}
        height={194}
        priority={!onDark}
        className={cn("w-auto flex-none drop-shadow-[0_2px_3px_rgb(23_17_15/0.25)]", onDark ? "h-14" : "h-11")}
      />
      <span className={cn("font-display leading-none", onDark ? "text-white" : "text-ink")}>
        <span className="block text-[17px] font-bold tracking-tight">Van der Zande</span>
        <span className={cn("mt-1 block text-xs font-medium", onDark ? "text-gold" : "text-muted")}>{site.tagline}</span>
      </span>
    </Link>
  );
}

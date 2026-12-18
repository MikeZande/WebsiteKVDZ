import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type Tone = "red" | "ink" | "gold" | "sand";

const tones: Record<Tone, string> = {
  red: "bg-red text-white",
  ink: "bg-ink text-white",
  gold: "bg-gold text-ink",
  sand: "bg-sand text-ink",
};

type Props = {
  href: string;
  title: string;
  text: string;
  label?: string;
  tone?: Tone;
  image?: { src: string; alt: string };
  className?: string;
};

/** Klikbare tegel: alleen gebruiken als de hele tegel naar een pagina leidt. */
export function Tile({ href, title, text, label, tone = "sand", image, className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative isolate flex min-h-[260px] flex-col justify-end overflow-hidden rounded-tile p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-9",
        image ? "bg-ink text-white" : tones[tone],
        className,
      )}
    >
      {image ? (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="-z-10 object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
          <span
            aria-hidden
            className={cn(
              "absolute inset-0 -z-10 bg-gradient-to-t",
              tone === "red" ? "from-red-deep via-red-deep/60 to-transparent" : "from-ink via-ink/60 to-transparent",
            )}
          />
        </>
      ) : null}
      {label ? (
        <span
          className={cn(
            "mb-auto self-start rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em]",
            image || tone === "red" || tone === "ink" ? "bg-white/15 text-white" : "bg-ink/10 text-ink",
          )}
        >
          {label}
        </span>
      ) : null}
      <h3 className="mt-10 font-display text-[clamp(30px,3.4vw,44px)] font-bold leading-none tracking-tight underline-offset-[6px] group-hover:underline">
        {title}
      </h3>
      <p className={cn("mt-3 max-w-[40ch] text-base", image || tone === "red" || tone === "ink" ? "text-white/80" : "text-ink/75")}>
        {text}
      </p>
    </Link>
  );
}

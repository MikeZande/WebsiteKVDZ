import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type Props = {
  href: string;
  title: string;
  description: string;
  image: string;
  accent?: "paper" | "mint";
  className?: string;
};

/** Klikbare kaart: alleen gebruiken als de hele kaart naar een pagina leidt. */
export function LinkCard({ href, title, description, image, accent = "paper", className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col border-4 border-ink shadow-hard-lg transition motion-safe:hover:-translate-x-1 motion-safe:hover:-translate-y-1 hover:shadow-[14px_14px_0_0_var(--color-ink)]",
        accent === "mint" ? "bg-mint" : "bg-mustard",
        className,
      )}
    >
      <div className="relative h-56 border-b-4 border-ink md:h-72">
        <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col px-6 pb-7 pt-5">
        <h3 className="font-display text-[clamp(2.75rem,5vw,4rem)] uppercase leading-none decoration-[5px] underline-offset-[6px] group-hover:underline">
          {title}
        </h3>
        <p className="mt-3 max-w-[40ch] text-lg font-medium">{description}</p>
      </div>
    </Link>
  );
}

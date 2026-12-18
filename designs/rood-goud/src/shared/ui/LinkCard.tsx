import { asset } from "@/shared/lib/asset";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type Props = {
  href: string;
  title: string;
  description: string;
  image: string;
  className?: string;
};

/** Klikbare kaart in de vorm van een kermisbord: alleen gebruiken als de hele kaart naar een pagina leidt. */
export function LinkCard({ href, title, description, image, className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "group block border-2 border-gold bg-wine-800 p-1.5 shadow-plaque transition hover:-translate-y-1 hover:bg-wine-700",
        className,
      )}
    >
      <div className="flex h-full flex-col border border-gold/60 px-6 pb-8 pt-6 text-center">
        <div className="flex-1 rounded-t-full border-2 border-gold p-1">
          <div
            className="h-full min-h-[200px] rounded-t-full bg-cover bg-center"
            style={{ backgroundImage: `url("${asset(image)}")` }}
          />
        </div>
        <h3 className="mt-6 font-display text-[30px] font-bold leading-tight text-gold-pale decoration-gold decoration-2 underline-offset-[6px] group-hover:underline">
          {title}
        </h3>
        <p className="mx-auto mt-2 max-w-[40ch] text-ivory/85">{description}</p>
      </div>
    </Link>
  );
}

import { asset } from "@/shared/lib/asset";
import Link from "next/link";

type Props = {
  href: string;
  title: string;
  description: string;
  image: string;
};

/** Klikbare kaart: alleen gebruiken als de hele kaart naar een pagina leidt. */
export function LinkCard({ href, title, description, image }: Props) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-card bg-sugar shadow-card transition hover:-translate-y-1 hover:shadow-lift focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold"
    >
      <div className="h-[190px] bg-cover bg-center" style={{ backgroundImage: `url("${asset(image)}")` }} />
      <div className="px-6 pb-[26px] pt-[22px]">
        <h3 className="mb-1.5 text-[22px] font-bold text-brick underline-offset-4 group-hover:underline">{title}</h3>
        <p className="text-base text-muted">{description}</p>
      </div>
    </Link>
  );
}

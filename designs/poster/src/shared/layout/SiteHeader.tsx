import Image from "next/image";
import Link from "next/link";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-ink bg-paper">
      <Container className="flex items-center justify-between gap-4 py-3">
        <Link href="/" aria-label={`${site.name}, naar de voorpagina`} className="flex items-center gap-3">
          <Image src={images.logoShield} alt="" width={176} height={194} priority className="h-11 w-auto md:h-14" />
          <span className="font-display text-[19px] uppercase leading-none text-balance tracking-[0.02em] sm:text-[22px] md:text-[28px]">
            {site.name}
            <span className="mt-1 hidden font-sans text-[11px] sm:block font-extrabold tracking-[0.18em]">{site.tagline}</span>
          </span>
        </Link>
        <NavLinks />
      </Container>
    </header>
  );
}

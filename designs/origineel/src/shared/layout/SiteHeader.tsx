import Image from "next/image";
import Link from "next/link";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b-[3px] border-gold bg-gradient-to-b from-brick-deep to-brick-dark">
      <Container className="flex flex-wrap items-center justify-between gap-x-4 py-2.5 md:gap-y-2 md:py-3.5">
        <Link href="/" aria-label={`${site.name}, naar de voorpagina`} className="flex min-w-0 flex-1 basis-0 items-center gap-3 md:flex-none md:basis-auto md:gap-4">
          <Image
            src={images.logoShield}
            alt=""
            width={176}
            height={194}
            priority
            className="h-[44px] w-auto drop-shadow-[0_2px_4px_rgba(0,0,0,.35)] md:h-[66px]"
          />
          <span className="text-base font-bold leading-[1.1] min-[400px]:text-[17px] tracking-[0.01em] text-white md:text-[25px]">
            {site.name}
            <span className="mt-1.5 hidden font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold md:block">
              {site.tagline}
            </span>
          </span>
        </Link>
        <NavLinks />
      </Container>
    </header>
  );
}

import Image from "next/image";
import Link from "next/link";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name}, naar de voorpagina`} className="flex items-center gap-3">
          <Image src={images.logoShield} alt="" width={176} height={194} priority className="h-12 w-auto flex-none" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[22px] tracking-[-0.01em] sm:text-[26px] md:text-[28px]">{site.name}</span>
            <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-kicker text-muted sm:block">
              {site.tagline} uit {site.city}
            </span>
          </span>
        </Link>
        <NavLinks />
        <MobileMenu />
      </Container>
    </header>
  );
}

import Image from "next/image";
import Link from "next/link";
import { dordrecht } from "@/domains/dordrecht/info";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";
import { navigation } from "./navigation";

const heading = "mb-5 font-engraved text-xs font-bold uppercase tracking-[0.22em] text-gold";
const link = "transition-colors hover:text-gold-pale";

export function SiteFooter() {
  return (
    <footer className="border-t-[5px] border-double border-gold bg-wine-950 bg-[radial-gradient(ellipse_at_top,var(--color-wine-800),transparent_60%)] pt-16 text-ivory/80">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label={`${site.name}, naar de voorpagina`} className="flex items-center gap-4">
              <Image src={images.logoShield} alt="" width={176} height={194} className="h-20 w-auto drop-shadow-[0_4px_8px_rgba(0,0,0,.5)]" />
              <span className="font-display text-xl font-bold leading-tight text-gold-pale">
                {site.name}
                <span className="mt-1 block font-engraved text-[11px] uppercase tracking-[0.22em] text-gold">
                  {site.tagline}
                </span>
              </span>
            </Link>
            <p className="mt-5">Familiebedrijf uit {site.city}</p>
          </div>

          <nav aria-label="Menu onderaan">
            <h2 className={heading}>Menu</h2>
            <ul className="grid gap-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="grid gap-2.5">
              <li>
                <a href={site.phone.href} className={link}>
                  {site.phone.label}
                </a>
              </li>
              <li>
                <a href={site.email.href} className={`${link} break-words`}>
                  {site.email.label}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={heading}>Winterkraam</h2>
            <p>{dordrecht.location}</p>
            <p className="mt-1 text-ivory/60">{dordrecht.season}</p>
            <Link
              href={dordrecht.href}
              className="mt-4 inline-block border-b border-gold/60 pb-0.5 font-engraved text-xs font-bold uppercase tracking-[0.16em] text-gold-light transition-colors hover:text-gold-pale"
            >
              Openingstijden
            </Link>
          </div>
        </div>

        <div className="mt-16 border-t border-gold/25 py-8 text-sm text-ivory/50">
          © {site.name}, {site.city}
        </div>
      </Container>
    </footer>
  );
}

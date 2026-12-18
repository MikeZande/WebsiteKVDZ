import Link from "next/link";
import { dordrecht } from "@/domains/dordrecht/info";
import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";
import { Logo } from "./Logo";
import { navigation } from "./navigation";

const heading = "mb-4 text-xs font-bold uppercase tracking-[0.16em] text-gold";
const link = "hover:text-gold";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink pt-20 text-white/80">
      <Container>
        <p className="max-w-[18ch] font-display text-[clamp(36px,5vw,64px)] font-bold leading-[1.02] tracking-tight text-white">
          Versgebakken, met aandacht en <span className="text-gold">vakmanschap</span>
        </p>

        <div className="mt-16 grid gap-10 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo onDark />
            <p className="mt-5 text-sm">Familiebedrijf uit {site.city}</p>
          </div>
          <div>
            <h2 className={heading}>Menu</h2>
            <ul className="grid gap-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="grid gap-2">
              <li>
                <a href={site.phone.href} className={link}>
                  {site.phone.label}
                </a>
              </li>
              <li>
                <a href={site.email.href} className={link}>
                  {site.email.label}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className={heading}>Winterkraam</h2>
            <p>{dordrecht.location}</p>
            <p className="mt-1 text-white/60">{dordrecht.season}</p>
          </div>
        </div>

        <p className="mt-14 border-t border-white/15 py-8 text-sm text-white/50">
          © {site.name}, {site.city}
        </p>
      </Container>
    </footer>
  );
}

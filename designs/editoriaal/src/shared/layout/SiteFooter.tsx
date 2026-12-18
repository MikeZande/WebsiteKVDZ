import Link from "next/link";
import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";
import { navigation } from "./navigation";

const label = "mb-4 text-xs font-semibold uppercase tracking-kicker text-crust";
const link = "transition-colors hover:text-paper";

export function SiteFooter() {
  return (
    <footer className="bg-ink-deep pb-10 pt-20 text-mist">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none text-paper">{site.name}</p>
            <p className="mt-4">{site.city}</p>
          </div>
          <div className="md:col-span-3">
            <p className={label}>Contact</p>
            <ul className="grid gap-2">
              <li>
                <a className={link} href={site.phone.href}>
                  {site.phone.label}
                </a>
              </li>
              <li>
                <a className={link} href={site.email.href}>
                  {site.email.label}
                </a>
              </li>
            </ul>
          </div>
          <nav aria-label="Menu onderaan" className="md:col-span-3">
            <p className={label}>Pagina&apos;s</p>
            <ul className="grid gap-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link className={link} href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-16 border-t border-ink-line pt-6 text-sm">&copy; Alle rechten voorbehouden</p>
      </Container>
    </footer>
  );
}

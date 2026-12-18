import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";
import { HeaderBar } from "./HeaderBar";

const stripLink = "transition-colors hover:text-gold-pale";

export function SiteHeader() {
  return (
    <header className="relative z-20">
      <div className="border-b border-gold/30 bg-wine-950 font-engraved text-xs tracking-[0.14em] text-gold">
        <Container className="flex items-center justify-between gap-4 py-2">
          <span className="flex flex-wrap gap-x-6">
            <a className={stripLink} href={site.phone.href}>
              {site.phone.label}
            </a>
            <a className={`${stripLink} hidden sm:inline`} href={site.email.href}>
              {site.email.label}
            </a>
          </span>
          <span className="uppercase">{site.city}</span>
        </Container>
      </div>
      <div className="border-b-[5px] border-double border-gold bg-wine-800 bg-[radial-gradient(ellipse_at_center,var(--color-wine-700),transparent_70%)]">
        <Container>
          <HeaderBar />
        </Container>
      </div>
    </header>
  );
}

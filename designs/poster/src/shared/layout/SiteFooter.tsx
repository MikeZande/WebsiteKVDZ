import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";
import { Tag } from "@/shared/ui/Typography";

const link = "font-display text-2xl tracking-[0.02em] text-paper hover:text-mustard md:text-3xl";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-ink bg-ink text-paper [&_:focus-visible]:outline-mustard">
      <div className="h-3 bg-[repeating-linear-gradient(-45deg,var(--color-mustard)_0_14px,var(--color-ink)_14px_28px)]" />
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr] md:items-end">
        <p className="font-display text-[clamp(2.25rem,5vw,4rem)] uppercase leading-[0.92] text-mustard text-balance">
          {site.name}
          <span className="mt-3 block font-sans text-base font-bold normal-case tracking-normal text-paper">
            {site.city}
          </span>
        </p>
        <div className="grid gap-5">
          <div>
            <Tag tone="mustard">Telefoon</Tag>
            <a className={`${link} mt-2 block`} href={site.phone.href}>
              {site.phone.label}
            </a>
          </div>
          <div>
            <Tag tone="mustard">E-mail</Tag>
            <a className={`${link} mt-2 block break-words`} href={site.email.href}>
              {site.email.label}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

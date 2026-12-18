import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";

const link = "inline-block py-1.5 underline underline-offset-[3px] hover:text-gold md:py-0";

export function SiteFooter() {
  return (
    <footer className="bg-brick-dark py-[34px] font-sans text-sm text-footer">
      <Container className="flex flex-wrap items-start justify-between gap-4">
        <span>
          © {site.name}
          <br />
          {site.city}
        </span>
        <span>
          Telefoon:{" "}
          <a className={link} href={site.phone.href}>
            {site.phone.label}
          </a>
          <br />
          E-mail:{" "}
          <a className={link} href={site.email.href}>
            {site.email.label}
          </a>
        </span>
      </Container>
    </footer>
  );
}

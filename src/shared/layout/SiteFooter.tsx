import { site } from "@/shared/config/site";
import { Container } from "@/shared/ui/Container";

const link = "underline underline-offset-[3px] hover:text-gold";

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

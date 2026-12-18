import { site } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { Container } from "@/shared/ui/Container";
import { MailIcon, PhoneIcon } from "@/shared/ui/icons";

const options = [
  { href: site.phone.href, label: "Bellen", value: site.phone.label, icon: PhoneIcon, tone: "bg-red text-white" },
  { href: site.email.href, label: "Mailen", value: site.email.label, icon: MailIcon, tone: "bg-ink text-white" },
];

export function ContactOptions() {
  return (
    <Container className="grid gap-4 pb-20 md:grid-cols-2 md:pb-28">
      {options.map(({ href, label, value, icon: Icon, tone }) => (
        <a
          key={href}
          href={href}
          className={cn("group flex min-h-[260px] flex-col justify-between rounded-tile p-8 transition-transform hover:-translate-y-1 sm:p-10", tone)}
        >
          <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-gold">
            <Icon className="size-7" />
          </span>
          <span>
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-gold">{label}</span>
            <span className="mt-2 block break-words font-display text-[22px] sm:text-[clamp(26px,3.2vw,40px)] font-bold leading-tight tracking-tight underline-offset-[6px] group-hover:underline">
              {value}
            </span>
          </span>
        </a>
      ))}
    </Container>
  );
}

import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { MailIcon, PhoneIcon } from "@/shared/ui/icons";
import { Photo } from "@/shared/ui/Photo";
import { Section } from "@/shared/ui/Section";

const methods = [
  { href: site.phone.href, label: "Bellen", value: site.phone.label, icon: PhoneIcon },
  { href: site.email.href, label: "Mailen", value: site.email.label, icon: MailIcon },
];

export function ContactIntro() {
  return (
    <Section className="pt-14 md:pt-20">
      <div className="grid gap-14 md:grid-cols-12 md:gap-x-10">
        <ul className="border-t border-ink md:col-span-6">
          {methods.map(({ href, label, value, icon: Icon }) => (
            <li key={href} className="border-b border-line">
              <a href={href} className="group flex items-center justify-between gap-6 py-8">
                <span>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-kicker text-muted">{label}</span>
                  <span className="break-all font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight decoration-crust decoration-1 underline-offset-[6px] group-hover:underline">
                    {value}
                  </span>
                </span>
                <Icon className="size-6 flex-none text-crust-deep" />
              </a>
            </li>
          ))}
        </ul>
        <Photo
          src={images.kraamEvenement}
          alt="Onze kraam op een evenement"
          position="30% center"
          sizes="(min-width: 768px) 40vw, 100vw"
          className="aspect-[4/3] md:col-span-5 md:col-start-8 md:aspect-[4/5]"
        />
      </div>
    </Section>
  );
}

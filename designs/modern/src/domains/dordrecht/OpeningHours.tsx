import { site } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { InfoItem, Placeholder, textLink } from "@/shared/ui/InfoItem";
import { Section } from "@/shared/ui/Section";
import { Eyebrow, Heading, Lead } from "@/shared/ui/Typography";
import { dordrecht } from "./info";

export function OpeningHours() {
  return (
    <Section tone="sand">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Openingstijden</Eyebrow>
          <Heading>Wanneer zijn we open</Heading>
          <Lead>De dagelijkse tijden volgen nog. Voorbestellen kan telefonisch of per e-mail.</Lead>
          <div className="mt-10 grid gap-8">
            <InfoItem label="Locatie">{dordrecht.location}</InfoItem>
            <InfoItem label="Voorbestellen">
              <a className={textLink} href={site.phone.href}>
                {site.phone.label}
              </a>
              <br />
              <a className={textLink} href={site.email.href}>
                {site.email.label}
              </a>
            </InfoItem>
            <InfoItem label="Betalen">
              <Placeholder>[Pinnen / contant]</Placeholder>
            </InfoItem>
          </div>
        </div>

        <table className="w-full self-start overflow-hidden rounded-tile bg-white lg:col-span-7">
          <caption className="sr-only">Openingstijden per dag</caption>
          <tbody>
            {dordrecht.days.map((day) => {
              const special = day === "Oudejaarsdag";
              return (
                <tr key={day} className={cn("border-b border-line last:border-b-0", special && "bg-gold-soft")}>
                  <th scope="row" className="px-7 py-5 text-left font-display text-xl font-semibold">
                    {day}
                  </th>
                  <td className="px-7 py-5 text-right">
                    <Placeholder>[uu:mm tot uu:mm]</Placeholder>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

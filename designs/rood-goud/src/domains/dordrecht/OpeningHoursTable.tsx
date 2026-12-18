import { Placeholder } from "@/shared/ui/Fact";
import { GoldFrame } from "@/shared/ui/GoldFrame";
import { dordrecht } from "./info";

/** Openingstijden als een emaille bord: donkerrood met goudkader. */
export function OpeningHoursTable() {
  return (
    <GoldFrame className="mt-10 bg-wine-800 shadow-plaque" innerClassName="px-2 py-3 sm:px-6 sm:py-5">
      <table className="w-full text-ivory">
        <caption className="sr-only">Openingstijden per dag</caption>
        <tbody>
          {dordrecht.days.map((day) => (
            <tr key={day} className="border-b border-dashed border-gold/40 last:border-b-0">
              <th
                scope="row"
                className="px-2 py-3.5 text-left font-engraved text-[13px] sm:px-3 sm:w-1/2 font-bold uppercase tracking-[0.14em] text-gold-light sm:text-base"
              >
                {day}
              </th>
              <td className="whitespace-nowrap px-2 py-3.5 text-right font-display text-base sm:px-3 sm:text-left sm:text-lg">
                <Placeholder>[hh:mm tot hh:mm]</Placeholder>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </GoldFrame>
  );
}

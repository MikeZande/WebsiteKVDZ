import { Placeholder } from "@/shared/ui/Fact";
import { dordrecht } from "./info";

export function OpeningHoursTable() {
  return (
    <table className="w-full border-t border-ink">
      <caption className="sr-only">Openingstijden per dag</caption>
      <tbody>
        {dordrecht.days.map((day) => (
          <tr key={day} className="border-b border-line">
            <th scope="row" className="py-5 pr-6 text-left font-display text-2xl font-normal md:text-3xl">
              {day}
            </th>
            <td className="py-5 text-right tabular-nums">
              <Placeholder>[uu:mm tot uu:mm]</Placeholder>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

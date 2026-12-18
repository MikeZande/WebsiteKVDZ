import { Placeholder } from "@/shared/ui/Fact";
import { dordrecht } from "./info";

export function OpeningHoursTable() {
  return (
    <table className="mt-7 w-full overflow-hidden rounded-card bg-sugar font-sans shadow-card">
      <tbody>
        {dordrecht.days.map((day) => (
          <tr key={day} className="border-b border-line last:border-b-0">
            <th scope="row" className="w-2/5 px-6 py-4 text-left font-serif text-lg font-normal text-brick">
              {day}
            </th>
            <td className="px-6 py-4">
              <Placeholder>[hh:mm – hh:mm]</Placeholder>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

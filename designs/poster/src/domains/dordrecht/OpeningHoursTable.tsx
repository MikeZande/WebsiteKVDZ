import { cn } from "@/shared/lib/cn";
import { Placeholder } from "@/shared/ui/Fact";
import { dordrecht } from "./info";

export function OpeningHoursTable() {
  return (
    <table className="mt-10 w-full border-4 border-ink bg-paper shadow-hard-lg">
      <caption className="sr-only">Openingstijden per dag</caption>
      <tbody>
        {dordrecht.days.map((day, i) => (
          <tr
            key={day}
            className={cn("border-b-2 border-ink last:border-b-0", i === dordrecht.days.length - 1 ? "bg-mint" : i % 2 === 1 && "bg-mustard/25")}
          >
            <th scope="row" className="px-4 py-3.5 text-left font-display text-xl sm:w-1/2 sm:px-5 sm:py-4 sm:text-2xl font-normal uppercase tracking-[0.02em] md:px-7 md:text-3xl">
              {day}
            </th>
            <td className="whitespace-nowrap px-4 py-3.5 text-base font-semibold sm:px-5 sm:py-4 sm:text-lg md:px-7">
              <Placeholder>[uu:mm tot uu:mm]</Placeholder>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

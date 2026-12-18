import { StarIcon } from "@/shared/ui/icons";

const words = ["Oliebollen", "Dagvers gebakken", "Friet", "Bergen op Zoom", "In de winter in Dordrecht", "Op uw evenement"];

/** Decoratieve lichtkrant bovenaan. Staat stil bij voorkeur voor minder beweging. */
export function Marquee() {
  return (
    <div aria-hidden className="overflow-hidden border-b-4 border-ink bg-ink py-2 text-mustard">
      <div className="flex w-max motion-safe:animate-marquee">
        {[0, 1].map((group) => (
          <ul key={group} className="flex shrink-0 items-center">
            {[...words, ...words].map((word, i) => (
              <li key={i} className="flex items-center gap-5 pr-5 font-display text-lg uppercase tracking-[0.06em]">
                {word}
                <StarIcon className={i % 2 ? "size-4 text-pink" : "size-4 text-mint"} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

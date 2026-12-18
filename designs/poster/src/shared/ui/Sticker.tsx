import { cn } from "@/shared/lib/cn";

const SPIKES = 28;

/** Sterrenvorm, eenmalig berekend. */
const burst = Array.from({ length: SPIKES * 2 }, (_, i) => {
  const r = i % 2 === 0 ? 49 : 42;
  const a = (i / (SPIKES * 2)) * Math.PI * 2;
  return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

const fills = { pink: "text-pink", mint: "text-mint", mustard: "text-mustard", paper: "text-paper" };

type Props = {
  children: React.ReactNode;
  tone?: keyof typeof fills;
  wobble?: boolean;
  large?: boolean;
  className?: string;
};

/** Ronde stempel-sticker met getande rand. */
export function Sticker({ children, tone = "pink", wobble = false, large = false, className }: Props) {
  return (
    <div
      className={cn(
        "relative grid size-32 -rotate-12 place-items-center text-center",
        large ? "md:size-48" : "md:size-40",
        fills[tone],
        wobble && "motion-safe:animate-wobble",
        className,
      )}
    >
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full drop-shadow-[4px_4px_0_var(--color-ink)]">
        <polygon points={burst} fill="currentColor" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="50" cy="50" r="33" fill="none" stroke="var(--color-ink)" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
      <span className="relative px-7 font-display text-lg uppercase leading-[1.05] text-ink md:text-2xl">{children}</span>
    </div>
  );
}

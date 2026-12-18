import { cn } from "@/shared/lib/cn";

/** Gegraveerde scheidingslijn: twee gouden lijnen met een ruit en krul in het midden. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 24"
      aria-hidden="true"
      className={cn("h-6 w-60 max-w-full text-gold", className)}
      fill="none"
      stroke="currentColor"
    >
      <path d="M4 12h78M158 12h78" strokeWidth="1" />
      <path d="M20 9h56M164 9h56" strokeWidth="0.6" opacity="0.6" />
      <path d="M86 12c8-8 18-8 22 0M154 12c-8-8-18-8-22 0" strokeWidth="1.2" />
      <path d="M86 12c8 8 18 8 22 0M154 12c-8 8-18 8-22 0" strokeWidth="1.2" />
      <path d="M120 3l9 9-9 9-9-9z" fill="currentColor" stroke="none" />
      <circle cx="82" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="158" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Kleine gouden ruit, voor hoeken van kaders. */
export function Diamond({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("block size-2.5 rotate-45 bg-gold", className)} />;
}

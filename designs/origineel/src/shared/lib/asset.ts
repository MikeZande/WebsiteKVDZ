/**
 * Zet het basispad voor een afbeelding uit /public. Alleen nodig bij CSS-achtergronden
 * (url(...)); next/image doet dit zelf. Op de gewone site is het basispad leeg.
 */
export function asset(src: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}

// Alleen gebruikt in de demo-build (SHOWCASE=1): statische export zonder beeldoptimalisatie,
// maar wel met het basispad ervoor, anders wijzen de foto's naar de hoofdmap van de host.
export default function showcaseImageLoader({ src }: { src: string }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}

export type NavItem = { href: string; label: string };

/** Platte navigatie: Dordrecht is een eigen menu-item, zodat openingstijden direct te vinden zijn. */
export const navigation: NavItem[] = [
  { href: "/", label: "Voorpagina" },
  { href: "/oliebollen", label: "Oliebollen" },
  { href: "/oliebollen/dordrecht", label: "Dordrecht" },
  { href: "/friet", label: "Friet" },
  { href: "/ons-verhaal", label: "Ons verhaal" },
  { href: "/contact", label: "Contact" },
];

/** Het meest specifieke menu-item dat bij het pad hoort. */
export function activeHref(pathname: string) {
  return navigation
    .filter((item) => (item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/")))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

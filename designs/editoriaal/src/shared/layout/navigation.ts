export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

export const navigation: NavItem[] = [
  { href: "/", label: "Voorpagina" },
  {
    href: "/oliebollen",
    label: "Oliebollen",
    children: [
      { href: "/oliebollen", label: "Onze oliebollen" },
      { href: "/oliebollen#opwarmen", label: "Opwarmtips" },
      { href: "/oliebollen/dordrecht", label: "Openingstijden Dordrecht" },
    ],
  },
  { href: "/friet", label: "Friet" },
  { href: "/ons-verhaal", label: "Ons verhaal" },
  { href: "/contact", label: "Contact" },
];

export function isActive(item: NavItem, pathname: string) {
  return item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");
}

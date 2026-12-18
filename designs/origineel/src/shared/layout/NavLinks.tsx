"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { navigation, type NavItem } from "./navigation";

// Op mobiel een rij met scheidingslijn en ruime tikdoelen, vanaf md de menubalk met streepje.
const linkBase = "block border-b py-3.5 text-lg transition-colors md:inline-block md:border-b-2 md:py-2 md:text-base";
const linkState = (active: boolean) =>
  active
    ? "border-gold text-white"
    : "border-white/15 text-white hover:text-gold md:border-transparent";

export function NavLinks() {
  const pathname = usePathname();
  // Het menu hoort bij een pad: na navigatie is het vanzelf weer dicht.
  const [openState, setOpen] = useState<{ key: string; path: string } | null>(null);
  const open = openState && openState.path === pathname ? openState.key : null;
  // Hamburgermenu op mobiel; hoort net als het uitklapmenu bij een pad.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const ref = useRef<HTMLDivElement>(null);

  // Sluit het uitklapmenu bij klikken elders en met Escape.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(null);
        setMenuPath(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      setMenuPath(null);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (item: NavItem) =>
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");

  return (
    <div ref={ref} className="contents">
      <button
        type="button"
        aria-expanded={menuOpen}
        aria-controls="hoofdmenu"
        onClick={() => setMenuPath(menuOpen ? null : pathname)}
        aria-label={menuOpen ? "Sluit menu" : "Open menu"}
        className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-full border border-white/30 text-xl text-gold md:hidden"
      >
        <span aria-hidden>{menuOpen ? "✕" : "☰"}</span>
      </button>
    <nav
      id="hoofdmenu"
      aria-label="Hoofdmenu"
      className={cn(
        "order-3 w-full flex-col font-sans font-semibold md:order-none md:flex md:w-auto md:flex-row md:flex-wrap md:items-center md:gap-x-[34px] md:gap-y-1",
        menuOpen ? "flex" : "hidden",
      )}
    >
      {navigation.map((item) =>
        item.children ? (
          <div key={item.label} className="group relative md:flex md:items-center md:gap-0.5">
            <Link href={item.href} className={cn(linkBase, linkState(isActive(item)))}>
              {item.label}
            </Link>
            <button
              type="button"
              aria-expanded={open === item.label}
              aria-label={`Toon menu ${item.label}`}
              onClick={() => setOpen(open === item.label ? null : { key: item.label, path: pathname })}
              className="hidden cursor-pointer p-1.5 text-lg font-bold text-gold md:inline"
            >
              ▾
            </button>
            <div
              className={cn(
                "pb-2 pl-4 md:absolute md:left-0 md:top-full md:z-30 md:min-w-[250px] md:rounded-[14px] md:bg-sugar md:p-2 md:shadow-[0_12px_30px_rgba(60,20,10,.22)] md:before:absolute md:before:inset-x-0 md:before:-top-3 md:before:h-3 md:before:content-[]",
                open === item.label ? "md:block" : "md:hidden md:group-focus-within:block md:group-hover:block",
              )}
            >
              {item.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block border-b border-white/10 py-3 text-base text-white/85 hover:text-gold md:rounded-[10px] md:border-0 md:px-3.5 md:py-[11px] md:text-ink md:hover:bg-cream md:hover:text-brick"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <Link key={item.href} href={item.href} className={cn(linkBase, linkState(isActive(item)))}>
            {item.label}
          </Link>
        ),
      )}
    </nav>
    </div>
  );
}

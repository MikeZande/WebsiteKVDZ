"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { images } from "@/shared/config/images";
import { site } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/shared/ui/icons";
import { navigation, type NavItem } from "./navigation";

const isActive = (pathname: string, item: NavItem) =>
  item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");

const desktopLink = (active: boolean) =>
  cn(
    "whitespace-nowrap border-b-2 py-1.5 font-engraved text-[15px] font-bold uppercase tracking-[0.16em] transition-colors",
    active ? "border-gold text-gold-pale" : "border-transparent text-ivory hover:text-gold-light",
  );

/** Logo links, menu rechts; op mobiel een uitklapmenu. */
export function HeaderBar() {
  const pathname = usePathname();
  // Open menu's horen bij een pad: na navigatie gaan ze vanzelf dicht.
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [mobile, setMobile] = useState<string | null>(null);
  const dropdownOpen = dropdown === pathname;
  const mobileOpen = mobile === pathname;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setDropdown(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdown(null);
        setMobile(null);
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const renderDesktop = (item: NavItem) =>
    item.children ? (
      <div key={item.label} className="group relative flex items-center gap-1">
        <Link href={item.href} className={desktopLink(isActive(pathname, item))}>
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={dropdownOpen}
          aria-label={`Toon menu ${item.label}`}
          onClick={() => setDropdown(dropdownOpen ? null : pathname)}
          className="cursor-pointer p-1 text-gold hover:text-gold-light"
        >
          <ChevronDownIcon className="size-4" />
        </button>
        <div
          className={cn(
            "absolute left-1/2 top-full z-30 w-64 -translate-x-1/2 pt-3",
            dropdownOpen ? "block" : "hidden group-focus-within:block group-hover:block",
          )}
        >
          <div className="border-2 border-gold bg-wine-900 p-1 shadow-plaque">
            <div className="border border-gold/50 py-1.5">
              {item.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block px-4 py-2.5 text-ivory transition-colors hover:bg-wine-700 hover:text-gold-pale"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    ) : (
      <Link key={item.href} href={item.href} className={desktopLink(isActive(pathname, item))}>
        {item.label}
      </Link>
    );

  const logo = (
    <Link
      href="/"
      aria-label={`${site.name}, naar de voorpagina`}
      className="flex min-w-0 items-center gap-3 xl:flex-none xl:gap-4"
    >
      <Image
        src={images.logoShield}
        alt=""
        width={176}
        height={194}
        priority
        className="h-14 w-auto drop-shadow-[0_4px_8px_rgba(0,0,0,.5)] xl:h-[76px]"
      />
      <span className="font-display text-xl font-bold leading-tight text-gold-pale xl:text-[22px]">
        {site.name}
        <span className="mt-1 hidden font-engraved text-[11px] sm:block font-bold uppercase tracking-[0.22em] text-gold">
          {site.tagline}
        </span>
      </span>
    </Link>
  );

  return (
    <div ref={ref}>
      {/* Desktop: logo links, menu rechts */}
      <div className="hidden items-center justify-between gap-8 py-4 xl:flex">
        {logo}
        <nav aria-label="Hoofdmenu" className="flex items-center gap-9">
          {navigation.map(renderDesktop)}
        </nav>
      </div>

      {/* Mobiel en tablet */}
      <div className="flex items-center justify-between gap-4 py-3 xl:hidden">
        {logo}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobiel-menu"
          onClick={() => setMobile(mobileOpen ? null : pathname)}
          className="inline-flex flex-none cursor-pointer items-center gap-2 border-2 border-gold px-3 py-2 font-engraved text-sm font-bold uppercase tracking-[0.14em] text-gold-pale"
        >
          {mobileOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          Menu
        </button>
      </div>
      <nav
        id="mobiel-menu"
        aria-label="Hoofdmenu"
        className={cn("border-t border-gold/40 pb-4 xl:hidden", mobileOpen ? "block" : "hidden")}
      >
        <ul className="grid">
          {navigation.map((item) => (
            <li key={item.label} className="border-b border-gold/20">
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "block py-3 font-engraved text-base font-bold uppercase tracking-[0.14em]",
                  isActive(pathname, item) ? "text-gold-light" : "text-ivory",
                )}
              >
                {item.label}
              </Link>
              {item.children ? (
                <ul className="mb-3 grid border-l-2 border-gold/60 pl-4">
                  {item.children
                    .filter((child) => child.href !== item.href)
                    .map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="block py-2 text-ivory/90 hover:text-gold-light">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

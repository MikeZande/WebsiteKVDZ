"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/shared/ui/icons";
import { navigation, type NavItem } from "./navigation";

const desktopLink = (active: boolean) =>
  cn(
    "border-2 px-3 py-1.5 text-[15px] font-extrabold uppercase tracking-[0.06em] transition-colors",
    active ? "border-ink bg-ink text-mustard" : "border-transparent hover:border-ink hover:bg-mustard",
  );

export function NavLinks() {
  const pathname = usePathname();
  // Open menu's horen bij een pad: na navigatie gaan ze vanzelf dicht.
  const [openState, setOpen] = useState<{ key: string; path: string } | null>(null);
  const open = openState && openState.path === pathname ? openState.key : null;
  const toggle = (key: string) => setOpen(open === key ? null : { key, path: pathname });
  const ref = useRef<HTMLDivElement>(null);

  // Sluit uitklapmenu's bij klikken elders en met Escape.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (item: NavItem) =>
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");

  const mobileOpen = open === "mobiel";

  return (
    <div ref={ref}>
      {/* Groot scherm */}
      <nav aria-label="Hoofdmenu" className="hidden items-center gap-1 lg:flex">
        {navigation.map((item) =>
          item.children ? (
            <div key={item.label} className="group relative flex items-center">
              <Link href={item.href} className={desktopLink(isActive(item))}>
                {item.label}
              </Link>
              <button
                type="button"
                aria-expanded={open === item.label}
                aria-label={`Toon menu ${item.label}`}
                onClick={() => toggle(item.label)}
                className="cursor-pointer p-1.5 hover:text-ink/70"
              >
                <ChevronDownIcon className="size-4" />
              </button>
              <div
                className={cn(
                  "absolute right-0 top-full z-30 min-w-[260px] pt-3",
                  open === item.label ? "block" : "hidden group-focus-within:block group-hover:block",
                )}
              >
                <div className="border-4 border-ink bg-paper p-2 shadow-hard">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setOpen(null)}
                      className="block px-3.5 py-2.5 font-bold hover:bg-mustard"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Link key={item.href} href={item.href} className={desktopLink(isActive(item))}>
              {item.label}
            </Link>
          ),
        )}
      </nav>

      {/* Klein scherm */}
      <button
        type="button"
        aria-expanded={mobileOpen}
        aria-controls="mobiel-menu"
        onClick={() => toggle("mobiel")}
        className="flex cursor-pointer items-center gap-2 border-4 border-ink bg-mustard px-3 py-2 font-display text-lg uppercase leading-none shadow-hard-sm active:translate-x-[3px] active:translate-y-[3px] active:shadow-none lg:hidden"
      >
        {mobileOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
        Menu
      </button>
      <nav
        id="mobiel-menu"
        aria-label="Hoofdmenu"
        className={cn(
          "absolute inset-x-0 top-full max-h-[calc(100vh-5rem)] overflow-y-auto border-b-4 border-ink bg-mint lg:hidden",
          mobileOpen ? "block" : "hidden",
        )}
      >
        <ul className="mx-auto max-w-[1200px] px-5 py-4">
          {navigation.map((item) => (
            <li key={item.label} className="border-b-2 border-ink last:border-b-0">
              <Link
                href={item.href}
                onClick={() => setOpen(null)}
                aria-current={isActive(item) ? "page" : undefined}
                className={cn(
                  "block py-3 font-display text-4xl uppercase leading-none",
                  isActive(item) && "underline decoration-4 underline-offset-[6px]",
                )}
              >
                {item.label}
              </Link>
              {item.children ? (
                <ul className="mb-3 grid gap-1 pl-1">
                  {item.children
                    .filter((child) => child.href !== item.href)
                    .map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={() => setOpen(null)}
                          className="inline-block py-1.5 text-lg font-bold underline decoration-2 underline-offset-4"
                        >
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

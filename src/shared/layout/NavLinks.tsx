"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { navigation, type NavItem } from "./navigation";

const linkBase = "border-b-2 py-2 transition-colors";
const linkState = (active: boolean) =>
  active ? "border-gold text-white" : "border-transparent text-white hover:text-gold";

export function NavLinks() {
  const pathname = usePathname();
  // Het menu hoort bij een pad: na navigatie is het vanzelf weer dicht.
  const [openState, setOpen] = useState<{ key: string; path: string } | null>(null);
  const open = openState && openState.path === pathname ? openState.key : null;
  const ref = useRef<HTMLElement>(null);

  // Sluit het uitklapmenu bij klikken elders en met Escape.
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

  return (
    <nav
      ref={ref}
      aria-label="Hoofdmenu"
      className="order-3 flex w-full flex-wrap items-center gap-x-5 gap-y-1 font-sans text-base font-semibold md:order-none md:w-auto md:gap-x-[34px]"
    >
      {navigation.map((item) =>
        item.children ? (
          <div key={item.label} className="group relative flex items-center gap-0.5">
            <Link href={item.href} className={cn(linkBase, linkState(isActive(item)))}>
              {item.label}
            </Link>
            <button
              type="button"
              aria-expanded={open === item.label}
              aria-label={`Toon menu ${item.label}`}
              onClick={() => setOpen(open === item.label ? null : { key: item.label, path: pathname })}
              className="cursor-pointer p-1.5 text-lg font-bold text-gold"
            >
              ▾
            </button>
            <div
              className={cn(
                "absolute left-0 top-full z-30 min-w-[250px] rounded-[14px] bg-sugar p-2 shadow-[0_12px_30px_rgba(60,20,10,.22)] before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-['']",
                open === item.label ? "block" : "hidden group-focus-within:block group-hover:block",
              )}
            >
              {item.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block rounded-[10px] px-3.5 py-[11px] text-ink hover:bg-cream hover:text-brick"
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
  );
}

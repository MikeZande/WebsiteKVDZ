"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { ChevronIcon } from "@/shared/ui/icons";
import { isActive, navigation } from "./navigation";

const linkBase =
  "relative py-2 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-crust after:transition-transform after:duration-300";
const linkState = (active: boolean) =>
  active ? "text-ink after:scale-x-100" : "text-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100";

/** Hoofdmenu voor grotere schermen. Op mobiel neemt MobileMenu het over. */
export function NavLinks() {
  const pathname = usePathname();
  // Het uitklapmenu hoort bij een pad: na navigatie is het vanzelf weer dicht.
  const [openState, setOpen] = useState<{ key: string; path: string } | null>(null);
  const open = openState && openState.path === pathname ? openState.key : null;
  const ref = useRef<HTMLElement>(null);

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

  return (
    <nav ref={ref} aria-label="Hoofdmenu" className="hidden items-center gap-8 lg:flex">
      {navigation.map((item) =>
        item.children ? (
          <div key={item.label} className="group relative flex items-center gap-1">
            <Link
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(linkBase, linkState(isActive(item, pathname)))}
            >
              {item.label}
            </Link>
            <button
              type="button"
              aria-expanded={open === item.label}
              aria-label={`Meer over ${item.label.toLowerCase()}`}
              onClick={() => setOpen(open === item.label ? null : { key: item.label, path: pathname })}
              className="cursor-pointer p-1 text-muted hover:text-ink"
            >
              <ChevronIcon className={cn("size-3.5 transition-transform", open === item.label && "rotate-180")} />
            </button>
            <div
              className={cn(
                "absolute -left-5 top-full z-30 min-w-[260px] pt-3",
                open === item.label ? "block" : "hidden group-focus-within:block group-hover:block",
              )}
            >
              <div className="border border-line bg-sugar py-2 shadow-[0_18px_40px_-20px_rgba(23,35,58,.35)]">
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block px-5 py-3 text-sm text-ink transition-colors hover:bg-paper-deep"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className={cn(linkBase, linkState(isActive(item, pathname)))}
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}

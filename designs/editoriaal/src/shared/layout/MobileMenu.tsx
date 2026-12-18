"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { isActive, navigation } from "./navigation";

/** Menuknop met uitklappanel voor kleine schermen. */
export function MobileMenu() {
  const pathname = usePathname();
  // Het menu hoort bij een pad: na navigatie is het vanzelf weer dicht.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPath(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobiel-menu"
        onClick={() => setOpenPath(open ? null : pathname)}
        className="flex cursor-pointer items-center gap-3 py-2 text-sm font-semibold"
      >
        {open ? "Sluiten" : "Menu"}
        <span aria-hidden className="relative block h-3 w-6">
          <span
            className={cn(
              "absolute left-0 top-0 h-px w-6 bg-ink transition-transform duration-300",
              open && "translate-y-[5.5px] rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute bottom-0 left-0 h-px w-6 bg-ink transition-transform duration-300",
              open && "-translate-y-[5.5px] -rotate-45",
            )}
          />
        </span>
      </button>

      <nav
        id="mobiel-menu"
        aria-label="Hoofdmenu"
        hidden={!open}
        // Ook een link naar een anker op dezelfde pagina sluit het menu.
        onClick={(e) => (e.target as HTMLElement).closest("a") && setOpenPath(null)}
        className="fixed inset-x-0 bottom-0 top-[73px] z-40 overflow-y-auto bg-paper"
      >
        <ul className="px-6 py-8">
          {navigation.map((item) => (
            <li key={item.label} className="border-b border-line py-4">
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "font-display text-4xl leading-tight",
                  isActive(item, pathname) ? "text-crust-deep" : "text-ink",
                )}
              >
                {item.label}
              </Link>
              {item.children ? (
                <ul className="mt-3 grid gap-2 pl-1">
                  {item.children
                    .filter((child) => child.href !== item.href)
                    .map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="text-muted hover:text-ink">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="grid gap-1 px-6 pb-10 text-sm">
          <a href={site.phone.href} className="font-semibold">
            {site.phone.label}
          </a>
          <a href={site.email.href} className="text-muted">
            {site.email.label}
          </a>
        </div>
      </nav>
    </div>
  );
}

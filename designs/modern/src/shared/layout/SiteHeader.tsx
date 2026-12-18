"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon } from "@/shared/ui/icons";
import { Logo } from "./Logo";
import { activeHref, navigation } from "./navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const active = activeHref(pathname);
  // Het menu hoort bij een pad: na navigatie is het vanzelf weer dicht.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 rounded-full border border-line bg-white py-2 pl-3 pr-2 shadow-float sm:pl-4">
        <Logo />

        <nav aria-label="Hoofdmenu" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active === item.href ? "page" : undefined}
                  className={cn(
                    "block rounded-full px-4 py-2.5 text-[15px] font-semibold transition-colors",
                    active === item.href ? "bg-red text-white" : "text-ink hover:bg-sand",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phone.href}
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-red sm:inline-flex"
          >
            <PhoneIcon className="size-4 text-gold" />
            Bel ons
          </a>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobiel-menu"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-red px-5 py-3 text-[15px] font-semibold text-white lg:hidden"
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            {open ? "Sluiten" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="mobiel-menu"
        hidden={!open}
        className="fixed inset-x-3 bottom-3 top-[84px] overflow-y-auto rounded-[28px] bg-red-deep p-6 text-white shadow-float sm:inset-x-5 lg:hidden"
      >
        <nav aria-label="Mobiel menu">
          <ul className="grid gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={active === item.href ? "page" : undefined}
                  className={cn(
                    "block rounded-2xl px-4 py-3 font-display text-3xl font-bold tracking-tight",
                    active === item.href ? "bg-white/10 text-gold" : "hover:bg-white/10",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid gap-3 border-t border-white/20 pt-6 text-lg">
          <a href={site.phone.href} className="inline-flex items-center gap-3">
            <PhoneIcon className="size-5 text-gold" />
            {site.phone.label}
          </a>
          <a href={site.email.href} className="inline-flex items-center gap-3">
            <MailIcon className="size-5 text-gold" />
            {site.email.label}
          </a>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";

export type TabItem = { id: string; label: string; icon?: React.ReactNode };

type Props = {
  tabs: TabItem[];
  label: string;
  /** Rendert de inhoud van het gekozen tabblad. */
  children: (activeId: string) => React.ReactNode;
};

/** Dikke keuzeknoppen boven een inhoudsvlak. Pijltjestoetsen wisselen van tabblad. */
export function Tabs({ tabs, label, children }: Props) {
  const [active, setActive] = useState(tabs[0].id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = tabs[(index + step + tabs.length) % tabs.length];
    setActive(next.id);
    refs.current[next.id]?.focus();
  };

  return (
    <div className="mt-8">
      <div role="tablist" aria-label={label} className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
        {tabs.map((tab, index) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls="tabpanel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => onKeyDown(e, index)}
              className={cn(
                "inline-flex cursor-pointer items-center justify-center gap-2.5 border-4 border-ink px-1 py-2.5 font-display text-base uppercase tracking-[0.03em] transition sm:px-5 sm:text-xl",
                isActive
                  ? "translate-x-[3px] translate-y-[3px] bg-ink text-mustard"
                  : "bg-paper shadow-hard-sm hover:bg-mint",
              )}
            >
              {tab.icon ? <span className="hidden sm:inline-flex">{tab.icon}</span> : null}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id="tabpanel"
        aria-labelledby={`tab-${active}`}
        className="mt-6 border-4 border-ink bg-paper p-6 shadow-hard-lg sm:p-8"
      >
        {children(active)}
      </div>
    </div>
  );
}

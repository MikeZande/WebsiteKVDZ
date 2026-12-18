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

/** Tabbladen als rustige onderstreepte keuzes. Pijltjestoetsen wisselen van tabblad. */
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
    <div className="mt-10">
      <div role="tablist" aria-label={label} className="flex gap-6 border-b border-line sm:gap-10">
        {tabs.map((tab, i) => {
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
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "-mb-px inline-flex cursor-pointer items-center gap-2.5 border-b-2 pb-4 text-base font-semibold transition-colors",
                isActive ? "border-crust text-ink" : "border-transparent text-muted hover:text-ink",
              )}
            >
              {tab.icon ? <span className="hidden text-crust-deep sm:inline-flex">{tab.icon}</span> : null}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="pt-10">
        {children(active)}
      </div>
    </div>
  );
}

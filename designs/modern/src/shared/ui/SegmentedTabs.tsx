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

/** Tabbladen als schakelaar met pillen. Pijltjestoetsen wisselen van blad. */
export function SegmentedTabs({ tabs, label, children }: Props) {
  const [active, setActive] = useState(tabs[0].id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className="mt-10">
      <div role="tablist" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-full bg-white p-1.5 shadow-float">
        {tabs.map((tab, index) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => onKeyDown(e, index)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold transition-colors sm:px-6",
                selected ? "bg-red text-white" : "text-ink hover:bg-sand",
              )}
            >
              {tab.icon ? <span className="hidden sm:inline-flex">{tab.icon}</span> : null}
              {tab.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} tabIndex={0} className="mt-8 rounded-tile">
        {children(active)}
      </div>
    </div>
  );
}

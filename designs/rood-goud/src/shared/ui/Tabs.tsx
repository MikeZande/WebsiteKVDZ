"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/cn";

export type TabItem = { id: string; label: string; icon?: React.ReactNode };

type Props = {
  tabs: TabItem[];
  label: string;
  /** Rendert de inhoud van het gekozen tabblad. */
  children: (activeId: string) => React.ReactNode;
};

/** Tabbladen als gouden knoppen boven een ivoren bord. */
export function Tabs({ tabs, label, children }: Props) {
  const [active, setActive] = useState(tabs[0].id);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (index + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setActive(tabs[next].id);
    document.getElementById(`tab-${tabs[next].id}`)?.focus();
  };

  return (
    <div className="mt-10">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2.5">
        {tabs.map((tab, index) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls="tabpanel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => onKeyDown(e, index)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2.5 border-2 px-4 py-2.5 font-engraved text-sm font-bold uppercase tracking-[0.14em] transition-colors sm:px-6",
                isActive
                  ? "border-gold-light bg-linear-to-b from-gold-light to-gold text-wine-950"
                  : "border-gold/70 text-gold-pale hover:border-gold-light hover:bg-wine-800",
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
        className="mt-4 border-2 border-gold bg-ivory p-1.5 text-ink shadow-plaque"
      >
        <div className="border border-gold/60 p-6 sm:p-8">{children(active)}</div>
      </div>
    </div>
  );
}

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

/** Tabbladen die aan de inhoudskaart vastzitten. Kaart en actief blad hebben de paginakleur. */
export function Tabs({ tabs, label, children }: Props) {
  const [active, setActive] = useState(tabs[0].id);

  return (
    <div className="mt-7">
      <div role="tablist" aria-label={label} className="relative z-10 -mb-px flex flex-wrap items-end gap-1.5">
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls="tabpanel"
              onClick={() => setActive(tab.id)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2.5 rounded-t-[14px] border border-b-0 px-3.5 pb-2.5 pt-3 font-sans text-[15px] font-bold transition-colors sm:px-6 sm:pb-3 sm:pt-3.5 sm:text-base focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-gold",
                isActive
                  ? "border-line-strong bg-cream pb-[13px] pt-4 text-brick"
                  : "border-transparent bg-tab text-muted hover:bg-tab-hover hover:text-brick",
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
        className="rounded-card rounded-tl-none border border-line-strong bg-cream p-7 font-sans sm:px-[30px]"
      >
        {children(active)}
      </div>
    </div>
  );
}

"use client";

import { AirfryerIcon, MicrowaveIcon, OvenIcon } from "@/shared/ui/icons";
import { Tabs, type TabItem } from "@/shared/ui/Tabs";
import { warmupMethods, type WarmupMethod } from "./warmup-methods";

const icons: Record<WarmupMethod["id"], React.ReactNode> = {
  airfryer: <AirfryerIcon className="size-[26px]" />,
  oven: <OvenIcon className="size-[26px]" />,
  magnetron: <MicrowaveIcon className="size-[26px]" />,
};

const tabs: TabItem[] = warmupMethods.map((m) => ({ id: m.id, label: m.label, icon: icons[m.id] }));

const statLabel = "mb-1 block font-sans text-xs font-bold uppercase tracking-[0.14em] text-gold";

export function WarmUpTips() {
  return (
    <Tabs tabs={tabs} label="Kies hoe u opwarmt">
      {(activeId) => {
        const method = warmupMethods.find((m) => m.id === activeId)!;
        return (
          <>
            <div className="mb-[18px] flex flex-wrap gap-x-12 gap-y-3 font-serif text-[22px] text-brick">
              <div>
                <b className={statLabel}>Temperatuur</b>
                {method.temperature}
              </div>
              <div>
                <b className={statLabel}>Tijd</b>
                {method.time}
              </div>
            </div>
            <ol className="grid list-decimal gap-2 pl-[22px] text-ink">
              {method.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </>
        );
      }}
    </Tabs>
  );
}

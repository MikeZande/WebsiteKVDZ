"use client";

import { AirfryerIcon, MicrowaveIcon, OvenIcon } from "@/shared/ui/icons";
import { Tabs, type TabItem } from "@/shared/ui/Tabs";
import { warmupMethods, type WarmupMethod } from "./warmup-methods";

const icons: Record<WarmupMethod["id"], React.ReactNode> = {
  airfryer: <AirfryerIcon className="size-[22px]" />,
  oven: <OvenIcon className="size-[22px]" />,
  magnetron: <MicrowaveIcon className="size-[22px]" />,
};

const tabs: TabItem[] = warmupMethods.map((m) => ({ id: m.id, label: m.label, icon: icons[m.id] }));

const statLabel = "mb-1 block font-engraved text-xs font-bold uppercase tracking-[0.2em] text-gold-dark";

export function WarmUpTips() {
  return (
    <Tabs tabs={tabs} label="Kies hoe u opwarmt">
      {(activeId) => {
        const method = warmupMethods.find((m) => m.id === activeId)!;
        return (
          <div className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-14">
            <div className="flex flex-wrap gap-x-12 gap-y-5 font-display text-2xl font-bold text-carmine md:flex-col">
              <div>
                <b className={statLabel}>Temperatuur</b>
                {method.temperature}
              </div>
              <div>
                <b className={statLabel}>Tijd</b>
                {method.time}
              </div>
            </div>
            <ol className="grid list-decimal gap-2.5 pl-6 text-lg text-ink marker:font-display marker:font-bold marker:text-carmine md:border-l md:border-dashed md:border-gold md:pl-14">
              {method.steps.map((step) => (
                <li key={step} className="pl-1">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        );
      }}
    </Tabs>
  );
}

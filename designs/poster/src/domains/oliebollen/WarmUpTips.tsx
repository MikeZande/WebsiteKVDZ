"use client";

import { AirfryerIcon, MicrowaveIcon, OvenIcon } from "@/shared/ui/icons";
import { Tabs, type TabItem } from "@/shared/ui/Tabs";
import { Tag } from "@/shared/ui/Typography";
import { warmupMethods, type WarmupMethod } from "./warmup-methods";

const icons: Record<WarmupMethod["id"], React.ReactNode> = {
  airfryer: <AirfryerIcon className="size-6" />,
  oven: <OvenIcon className="size-6" />,
  magnetron: <MicrowaveIcon className="size-6" />,
};

const tabs: TabItem[] = warmupMethods.map((m) => ({ id: m.id, label: m.label, icon: icons[m.id] }));

export function WarmUpTips() {
  return (
    <Tabs tabs={tabs} label="Kies hoe u opwarmt">
      {(activeId) => {
        const method = warmupMethods.find((m) => m.id === activeId)!;
        return (
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
            <div className="grid content-start gap-6">
              <div>
                <Tag>Temperatuur</Tag>
                <p className="mt-2 font-display text-4xl uppercase leading-none">{method.temperature}</p>
              </div>
              <div>
                <Tag>Tijd</Tag>
                <p className="mt-2 font-display text-4xl uppercase leading-none">{method.time}</p>
              </div>
            </div>
            <ol className="grid gap-4">
              {method.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-4 text-lg font-medium">
                  <span
                    aria-hidden
                    className="grid size-10 flex-none place-items-center rounded-full border-[3px] border-ink bg-mint font-display text-xl"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        );
      }}
    </Tabs>
  );
}

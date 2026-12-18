"use client";

import { AirfryerIcon, MicrowaveIcon, OvenIcon } from "@/shared/ui/icons";
import { SegmentedTabs, type TabItem } from "@/shared/ui/SegmentedTabs";
import { warmupMethods, type WarmupMethod } from "./warmup-methods";

const icons: Record<WarmupMethod["id"], React.ReactNode> = {
  airfryer: <AirfryerIcon className="size-5" />,
  oven: <OvenIcon className="size-5" />,
  magnetron: <MicrowaveIcon className="size-5" />,
};

const tabs: TabItem[] = warmupMethods.map((m) => ({ id: m.id, label: m.label, icon: icons[m.id] }));

export function WarmUpTips() {
  return (
    <SegmentedTabs tabs={tabs} label="Kies hoe u opwarmt">
      {(activeId) => {
        const method = warmupMethods.find((m) => m.id === activeId)!;
        return (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <dl className="grid content-start gap-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
              <div className="border-t-4 border-red pt-5">
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-red">Temperatuur</dt>
                <dd className="mt-2 font-display text-4xl font-bold tracking-tight">{method.temperature}</dd>
              </div>
              <div className="border-t-4 border-gold pt-5">
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-gold-deep">Tijd</dt>
                <dd className="mt-2 font-display text-4xl font-bold tracking-tight">{method.time}</dd>
              </div>
            </dl>
            <ol className="grid gap-3 lg:col-span-8">
              {method.steps.map((step, index) => (
                <li key={step} className="flex gap-5 border-b-2 border-ink/10 pb-4 pt-2 text-lg">
                  <span className="font-display font-bold text-red">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        );
      }}
    </SegmentedTabs>
  );
}

"use client";

import { AirfryerIcon, MicrowaveIcon, OvenIcon } from "@/shared/ui/icons";
import { Tabs, type TabItem } from "@/shared/ui/Tabs";
import { warmupMethods, type WarmupMethod } from "./warmup-methods";

const icons: Record<WarmupMethod["id"], React.ReactNode> = {
  airfryer: <AirfryerIcon className="size-5" />,
  oven: <OvenIcon className="size-5" />,
  magnetron: <MicrowaveIcon className="size-5" />,
};

const tabs: TabItem[] = warmupMethods.map((m) => ({ id: m.id, label: m.label, icon: icons[m.id] }));

const statLabel = "mb-2 text-xs font-semibold uppercase tracking-kicker text-muted";

export function WarmUpTips() {
  return (
    <Tabs tabs={tabs} label="Kies hoe u opwarmt">
      {(activeId) => {
        const method = warmupMethods.find((m) => m.id === activeId)!;
        return (
          <>
            <dl className="grid gap-8 sm:grid-cols-2">
              <div>
                <dt className={statLabel}>Temperatuur</dt>
                <dd className="font-display text-4xl leading-tight">{method.temperature}</dd>
              </div>
              <div>
                <dt className={statLabel}>Tijd</dt>
                <dd className="font-display text-4xl leading-tight">{method.time}</dd>
              </div>
            </dl>
            <ol className="mt-10 grid gap-0 border-t border-line">
              {method.steps.map((step, i) => (
                <li key={step} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-4">
                  <span aria-hidden className="pt-0.5 text-xs font-semibold tabular-nums tracking-kicker text-crust-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </>
        );
      }}
    </Tabs>
  );
}

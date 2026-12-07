import type { ReactNode } from "react";

type Stat = {
  value: string;
  label: string;
};

const STATS: Stat[] = [
  { value: "2+", label: "Years in marketing" },
  { value: "2", label: "Orgs led" },
  { value: "1", label: "FMCG internship" },
  { value: "3", label: "Brands worked on" },
];

export function QuickStats(): ReactNode {
  return (
    <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-6 sm:p-8 dark:bg-foreground/3">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
            <span className="text-[28px] font-semibold tracking-tight text-foreground sm:text-[32px]">
              {stat.value}
            </span>
            <span className="text-[13px] tracking-tight text-foreground/60 sm:text-[14px]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/marketing/use-in-view";

export type ValueItem = {
  name: string;
  desc: string;
  icon: LucideIcon;
  color: string;
  bg: string;
};

export function ValueGrid({ values }: { values: ValueItem[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {values.map((v, i) => {
        const Icon = v.icon;
        return (
          <Reveal key={v.name} delayMs={i * 80}>
            <div className="card-hover rounded-2xl border border-[var(--voci-border)] bg-white p-6 shadow-sm">
              <div className={`inline-flex rounded-xl p-3 ${v.bg}`}>
                <Icon className={`h-6 w-6 ${v.color}`} />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[var(--voci-dark-blue)]">{v.name}</h3>
              <p className="mt-2 text-sm text-[var(--voci-muted)]">{v.desc}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

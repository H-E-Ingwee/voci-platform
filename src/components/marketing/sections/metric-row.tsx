import { StatCounter } from "@/components/marketing/stat-counter";
import { Reveal } from "@/components/marketing/use-in-view";

export type MetricItem = {
  label: string;
  end: number | string;
  prefix?: string;
  suffix?: string;
};

export function MetricRow({ metrics, bare = false }: { metrics: MetricItem[]; bare?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((m, i) => (
        <Reveal key={m.label} delayMs={i * 100}>
          <StatCounter
            end={m.end}
            label={m.label}
            prefix={m.prefix}
            suffix={m.suffix}
            bare={bare}
          />
        </Reveal>
      ))}
    </div>
  );
}

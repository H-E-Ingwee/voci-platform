import { cn } from "@/lib/utils";

export function ProgressRing({
  value,
  max = 100,
  size = 80,
  stroke = 6,
  label,
  sublabel,
  className,
}: {
  value: number;
  max?: number;
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
  className?: string;
}) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  return (
    <div className={cn("relative inline-flex flex-col items-center", className)}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--voci-light-blue)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--voci-gold)"
          strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">{pct}%</span>
      </div>
      {label && <p className="mt-2 text-sm font-semibold text-[var(--voci-dark-blue)]">{label}</p>}
      {sublabel && <p className="text-xs text-[var(--voci-muted)]">{sublabel}</p>}
    </div>
  );
}

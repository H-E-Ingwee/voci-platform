import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export function FormStepper({
  steps,
  current,
}: {
  steps: string[];
  current: number;
}) {
  return (
    <div className="mb-8 flex items-center justify-between gap-2">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={step} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                done && "bg-[var(--voci-success)] text-white",
                active && !done && "bg-[var(--voci-blue)] text-white",
                !done && !active && "bg-[var(--voci-light-blue)] text-[var(--voci-muted)]"
              )}
            >
              {done ? <Check size={16} /> : i + 1}
            </div>
            <span
              className={cn(
                "hidden text-xs font-semibold sm:block",
                active ? "text-[var(--voci-dark-blue)]" : "text-[var(--voci-muted)]"
              )}
            >
              {step}
            </span>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "mx-1 hidden h-0.5 flex-1 sm:block",
                  i < current ? "bg-[var(--voci-blue)]" : "bg-[var(--voci-border)]"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

interface StatCounterProps {
  end: number | string;
  label: string;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
  bare?: boolean;
}

export function StatCounter({ end, label, prefix = "", suffix = "", className, duration = 1000, bare = false }: StatCounterProps) {
  const target = useMemo(() => {
    if (typeof end === "number") return end;
    const digits = String(end).replace(/[^0-9]/g, "");
    return Number(digits) || 0;
  }, [end]);

  const displaySuffix = useMemo(() => {
    if (typeof end === "string") {
      const suffixMatch = String(end).match(/[^0-9]+$/);
      return suffixMatch ? suffixMatch[0] : suffix;
    }
    return suffix;
  }, [end, suffix]);

  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.round(target / (duration / 30)));
    const interval = window.setInterval(() => {
      start += step;
      if (start >= target) {
        setValue(target);
        window.clearInterval(interval);
      } else {
        setValue(start);
      }
    }, 30);

    return () => window.clearInterval(interval);
  }, [target, duration]);

  return (
    <div
      className={cn(
        bare ? "rounded-none bg-transparent p-0 shadow-none border-none" : "rounded-3xl bg-white p-6 shadow-xl border border-[var(--voci-blue)]/10",
        className
      )}
    >
      {label && <p className="text-sm uppercase tracking-[0.22em] text-[var(--voci-gold)] font-semibold">{label}</p>}
      <p className={cn("mt-4 font-display text-4xl font-bold text-[var(--voci-dark-blue)]", bare && "mt-0 text-3xl")}> 
        {prefix}
        {value}
        {displaySuffix}
      </p>
    </div>
  );
}

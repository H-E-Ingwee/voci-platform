"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { APPLY_FAQ } from "@/lib/content/apply-faq";

export function ApplyFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="rounded-3xl border border-[var(--voci-border)] bg-[var(--voci-light-blue)]/40 p-6 md:p-8">
      <h2 className="font-display text-xl font-bold text-[var(--voci-dark-blue)]">Frequently asked questions</h2>
      <p className="mt-1 text-sm text-[var(--voci-muted)]">Before you apply — quick answers about Cohort 2.</p>
      <ul className="mt-6 space-y-2">
        {APPLY_FAQ.map((item, i) => {
          const isOpen = open === i;
          return (
            <li key={item.q} className="overflow-hidden rounded-2xl border border-[var(--voci-border)] bg-white">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[var(--voci-dark-blue)]"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                {item.q}
                <ChevronDown className={cn("h-5 w-5 shrink-0 text-[var(--voci-blue)] transition", isOpen && "rotate-180")} />
              </button>
              {isOpen && (
                <p className="border-t border-[var(--voci-border)] px-5 py-4 text-sm leading-relaxed text-[var(--voci-gray-text)]">
                  {item.a}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

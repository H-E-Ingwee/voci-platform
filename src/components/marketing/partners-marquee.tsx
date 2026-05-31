"use client";

import { PARTNERS } from "@/lib/content/partnerships";
import { cn } from "@/lib/utils";

function PartnerBadge({ name, status }: { name: string; status: string }) {
  return (
    <div
      className={cn(
        "mx-3 flex shrink-0 items-center rounded-xl border px-6 py-3 shadow-sm transition-all",
        "border-[var(--voci-border)] bg-white grayscale hover:grayscale-0 hover:border-[var(--voci-blue)]/30 hover:shadow-md",
        status === "active" && "border-[var(--voci-gold)]/40"
      )}
    >
      <span className="whitespace-nowrap font-display text-sm font-bold text-[var(--voci-dark-blue)]">
        {name}
      </span>
      {status === "active" && (
        <span className="ml-2 rounded-full bg-[var(--voci-gold)]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--voci-gold)]">
          Active
        </span>
      )}
    </div>
  );
}

function MarqueeRow({ reverse }: { reverse?: boolean }) {
  const row = [...PARTNERS, ...PARTNERS];
  return (
    <div className="flex overflow-hidden py-2">
      <div className={cn("flex", reverse ? "animate-marquee-reverse" : "animate-marquee")}>
        {row.map((p, i) => (
          <PartnerBadge key={`${p.id}-${i}`} name={p.name} status={p.status} />
        ))}
      </div>
    </div>
  );
}

export function PartnersMarquee({ title }: { title?: string }) {
  return (
    <section className="overflow-hidden bg-[var(--voci-light-blue)] py-12">
      {title && (
        <p className="section-subtitle mb-6 text-center text-[var(--voci-red)]">{title}</p>
      )}
      <p className="mb-8 text-center font-display text-2xl font-bold text-[var(--voci-dark-blue)]">
        Partners & Collaborators
      </p>
      <MarqueeRow />
      <MarqueeRow reverse />
      {/* Reduced motion fallback */}
      <div className="mt-6 hidden flex-wrap justify-center gap-3 px-4 motion-reduce:flex">
        {PARTNERS.map((p) => (
          <PartnerBadge key={p.id} name={p.name} status={p.status} />
        ))}
      </div>
    </section>
  );
}

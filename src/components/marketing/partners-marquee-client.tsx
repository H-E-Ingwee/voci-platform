"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { PartnerRecord } from "@/lib/content/partner-data";

function PartnerBadge({ partner }: { partner: PartnerRecord }) {
  return (
    <div
      className={cn(
        "group mx-4 flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border bg-white px-4 shadow-sm transition-all",
        "border-[var(--voci-border)] hover:border-[var(--voci-blue)]/40 hover:shadow-md",
        partner.status === "active" && "border-[var(--voci-gold)]/40"
      )}
    >
      {partner.logo_url ? (
        <Image
          src={partner.logo_url}
          alt={partner.name}
          width={120}
          height={48}
          className="max-h-12 w-auto object-contain grayscale transition duration-300 group-hover:grayscale-0"
          unoptimized
        />
      ) : (
        <span className="text-center font-display text-xs font-bold leading-tight text-[var(--voci-dark-blue)]">
          {partner.name}
        </span>
      )}
    </div>
  );
}

function MarqueeRow({ partners, reverse }: { partners: PartnerRecord[]; reverse?: boolean }) {
  const row = [...partners, ...partners];
  return (
    <div className="group/marquee flex overflow-hidden py-2">
      <div
        className={cn(
          "flex hover:[animation-play-state:paused]",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        {row.map((p, i) => (
          <PartnerBadge key={`${p.id}-${i}`} partner={p} />
        ))}
      </div>
    </div>
  );
}

export function PartnersMarqueeClient({
  partners,
  title,
}: {
  partners: PartnerRecord[];
  title?: string;
}) {
  if (partners.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-[var(--voci-light-blue)] py-12">
      {title && (
        <p className="section-subtitle mb-6 text-center text-[var(--voci-red)]">{title}</p>
      )}
      <p className="mb-8 text-center font-display text-2xl font-bold text-[var(--voci-dark-blue)]">
        Partners & Collaborators
      </p>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--voci-light-blue)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--voci-light-blue)] to-transparent" />
        <MarqueeRow partners={partners} />
        <MarqueeRow partners={partners} reverse />
      </div>

      <div className="mt-6 hidden flex-wrap justify-center gap-3 px-4 motion-reduce:flex">
        {partners.map((p) => (
          <PartnerBadge key={p.id} partner={p} />
        ))}
      </div>
    </section>
  );
}

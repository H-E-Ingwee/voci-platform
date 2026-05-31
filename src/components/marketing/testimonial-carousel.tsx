"use client";

import { useEffect, useState } from "react";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import type { LucideIcon } from "lucide-react";

type Item = {
  id: string;
  quote: string;
  author: string;
  role: string;
  impact: string;
  icon: LucideIcon;
};

export function TestimonialCarousel({ items }: { items: Item[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (items.length <= 1 || paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [items.length, paused]);

  if (!items.length) return null;

  const visible = [
    items[index],
    items[(index + 1) % items.length],
    items[(index + 2) % items.length],
  ].filter((v, i, arr) => arr.findIndex((x) => x.id === v.id) === i);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="grid gap-6 md:grid-cols-3"
    >
      {visible.map((t) => {
        const Icon = t.icon;
        return (
          <TestimonialCard
            key={t.id}
            quote={t.quote}
            author={t.author}
            role={t.role}
            impact={t.impact}
            icon={<Icon className="h-6 w-6" />}
          />
        );
      })}
    </div>
  );
}

import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/marketing/use-in-view";

export type SphereItem = {
  title: string;
  desc: string;
  icon: LucideIcon;
};

export function SphereCards({ spheres }: { spheres: SphereItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {spheres.map((s, i) => {
        const Icon = s.icon;
        return (
          <Reveal key={s.title} delayMs={i * 60}>
            <div className="card-hover rounded-2xl border border-[var(--voci-border)] bg-white p-5 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--voci-light-blue)]">
                <Icon className="h-6 w-6 text-[var(--voci-blue)]" />
              </div>
              <h3 className="mt-3 font-semibold text-[var(--voci-dark-blue)]">{s.title}</h3>
              <p className="mt-1 text-xs text-[var(--voci-muted)]">{s.desc}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

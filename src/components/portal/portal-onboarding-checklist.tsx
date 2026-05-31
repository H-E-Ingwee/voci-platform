import Link from "next/link";
import { CheckCircle, Circle } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import type { Profile } from "@/lib/types";

export function PortalOnboardingChecklist({
  profile,
  hasUpcomingSession,
  pendingAssignments,
}: {
  profile: Profile;
  hasUpcomingSession: boolean;
  pendingAssignments: number;
}) {
  const profileComplete = Boolean(profile.phone && profile.sphere);
  const steps = [
    { done: profileComplete, label: "Complete your profile", href: "/portal/profile" },
    { done: hasUpcomingSession, label: "Review your next session", href: "/portal/sessions" },
    { done: pendingAssignments === 0, label: "Submit pending assignments", href: "/portal/assignments" },
    { done: false, label: "Introduce yourself in a hub", href: "/portal/hubs" },
  ];
  const completed = steps.filter((s) => s.done).length;
  if (completed >= steps.length) return null;

  return (
    <Panel className="mb-6 border-2 border-[var(--voci-gold)]/30 bg-[var(--voci-gold)]/5">
      <p className="text-xs font-bold uppercase text-[var(--voci-gold)]">Getting started</p>
      <h2 className="mt-1 font-display text-xl font-bold text-[var(--voci-dark-blue)]">
        Your first-run checklist ({completed}/{steps.length})
      </h2>
      <ul className="mt-4 space-y-2">
        {steps.map((step) => (
          <li key={step.label}>
            <Link href={step.href} className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-white/60">
              {step.done ? (
                <CheckCircle className="h-5 w-5 shrink-0 text-[var(--voci-blue)]" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-[var(--voci-muted)]" />
              )}
              <span className={step.done ? "text-[var(--voci-muted)] line-through" : "font-medium"}>{step.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

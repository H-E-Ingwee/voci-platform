"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import type { Profile } from "@/lib/types";

const tierColors = {
  exemplary: "success" as const,
  satisfactory: "gold" as const,
  at_risk: "warning" as const,
  critical: "danger" as const,
};

export function AdminAttendanceClient({
  memberStats,
}: {
  memberStats: Array<{
    member: Profile;
    rate: number;
    tier: keyof typeof tierColors;
    present: number;
    total: number;
  }>;
}) {
  const [filter, setFilter] = useState<"all" | "at_risk">("all");

  const filtered =
    filter === "at_risk"
      ? memberStats.filter((m) => m.tier === "at_risk" || m.tier === "critical")
      : memberStats;

  return (
    <div>
      <PageHeader
        title="Attendance dashboard"
        description="Policy tiers: 90%+ exemplary · 70–89% satisfactory · 50–69% at risk · <50% critical"
      />

      <div className="mb-6 flex gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
            filter === "all" ? "bg-[var(--voci-blue)] text-white" : "bg-white text-[var(--voci-muted)]"
          }`}
        >
          All members
        </button>
        <button
          type="button"
          onClick={() => setFilter("at_risk")}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
            filter === "at_risk" ? "bg-[var(--voci-blue)] text-white" : "bg-white text-[var(--voci-muted)]"
          }`}
        >
          At risk
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No attendance data"
          description={filter === "at_risk" ? "No members are currently at risk." : "Member check-ins will appear after sessions."}
          actionLabel="Manage sessions"
          actionHref="/admin/sessions"
        />
      ) : (
        <div className="space-y-3">
          {filtered.map(({ member, rate, tier, present, total }) => (
            <Panel key={member.id} className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-medium text-[var(--voci-dark-blue)]">{member.full_name}</span>
              <div className="flex items-center gap-2">
                <Badge variant={tierColors[tier]}>{rate}%</Badge>
                <span className="text-sm text-[var(--voci-muted)]">
                  ({present}/{total}) · {tier.replace("_", " ")}
                </span>
              </div>
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { SessionCheckIn } from "@/components/portal/session-check-in";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Session } from "@/lib/types";
import { ChevronDown, ExternalLink } from "lucide-react";

type Filter = "all" | "upcoming" | "attended" | "missed";

const pillarColors: Record<string, string> = {
  Communication: "bg-[var(--voci-blue)]",
  Branding: "bg-[var(--voci-gold)]",
  Leadership: "bg-[var(--voci-red)]",
  Hubs: "bg-purple-500",
  Foundation: "bg-[var(--voci-dark-blue)]",
};

export function SessionsTimeline({
  sessions,
  attendanceMap,
}: {
  sessions: Session[];
  attendanceMap: Record<string, boolean>;
  userId?: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const now = new Date();

  const filtered = sessions.filter((s) => {
    const attended = attendanceMap[s.id];
    const upcoming = new Date(s.starts_at) >= now;
    if (filter === "upcoming") return upcoming;
    if (filter === "attended") return attended;
    if (filter === "missed") return !upcoming && !attended;
    return true;
  });

  const byMonth = filtered.reduce<Record<string, Session[]>>((acc, s) => {
    const month = new Date(s.starts_at).toLocaleDateString("en-KE", { month: "long", year: "numeric" });
    (acc[month] ??= []).push(s);
    return acc;
  }, {});

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "upcoming", label: "Upcoming" },
    { id: "attended", label: "Attended" },
    { id: "missed", label: "Missed" },
  ];

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilter(t.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              filter === t.id
                ? "bg-[var(--voci-blue)] text-white"
                : "bg-white text-[var(--voci-muted)] hover:bg-[var(--voci-light-blue)]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {Object.entries(byMonth).map(([month, monthSessions]) => (
          <div key={month}>
            <h3 className="mb-4 font-display text-lg font-bold text-[var(--voci-dark-blue)]">{month}</h3>
            <div className="relative space-y-4 border-l-2 border-[var(--voci-border)] pl-6">
              {monthSessions.map((s) => {
                const attended = attendanceMap[s.id];
                const upcoming = new Date(s.starts_at) >= now;
                const open = expanded === s.id;
                return (
                  <div key={s.id} className="relative">
                    <div className="absolute -left-[1.6rem] top-4 h-3 w-3 rounded-full border-2 border-white bg-[var(--voci-blue)] shadow" />
                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                      <div className={cn("h-1", pillarColors[s.pillar ?? ""] ?? "bg-[var(--voci-blue)]")} />
                      <div className="p-5">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant="gold">{s.pillar}</Badge>
                              {s.session_type === "recap" && <Badge variant="blue">Recap</Badge>}
                            </div>
                            <h4 className="mt-2 font-display text-lg font-semibold text-[var(--voci-dark-blue)]">{s.title}</h4>
                            <p className="mt-1 text-sm text-[var(--voci-muted)]">{formatDateTime(s.starts_at)}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <SessionCheckIn sessionId={s.id} checked={attended} />
                            <Badge variant={attended ? "success" : upcoming ? "warning" : "danger"}>
                              {attended ? "Attended" : upcoming ? "Upcoming" : "Missed"}
                            </Badge>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setExpanded(open ? null : s.id)}
                          className="mt-3 flex items-center gap-1 text-sm font-semibold text-[var(--voci-blue)]"
                        >
                          Details <ChevronDown size={16} className={cn("transition", open && "rotate-180")} />
                        </button>
                        {open && (
                          <div className="mt-4 rounded-xl bg-[var(--voci-light-blue)]/50 p-4 text-sm">
                            <p className="text-[var(--voci-muted)]">
                              {s.description ?? "Session resources and recap will appear here after the session."}
                            </p>
                            {s.meet_url && (
                              <a
                                href={s.meet_url}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-3 inline-flex items-center gap-1 font-semibold text-[var(--voci-gold)] hover:underline"
                              >
                                Join Google Meet <ExternalLink size={14} />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

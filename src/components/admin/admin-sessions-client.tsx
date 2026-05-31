"use client";

import { useState } from "react";
import { Panel } from "@/components/ui/panel";
import { SessionAttendanceRoster } from "@/components/admin/session-attendance-roster";
import type { Profile, Session } from "@/lib/types";

type SessionRow = Session & { formattedDate: string; presentIds: string[] };

export function AdminSessionsClient({
  sessions,
  members,
}: {
  sessions: SessionRow[];
  members: Profile[];
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="mt-8 space-y-3">
      {sessions.map((s) => (
        <div key={s.id}>
          <Panel
            className="cursor-pointer"
            onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
          >
            <p className="font-semibold text-[var(--voci-dark-blue)]">{s.title}</p>
            <p className="text-sm text-[var(--voci-muted)]">
              {s.formattedDate} · {s.pillar} · {s.presentIds.length}/{members.length} present
            </p>
          </Panel>
          {expandedId === s.id && (
            <SessionAttendanceRoster
              sessionId={s.id}
              sessionTitle={s.title}
              members={members}
              presentIds={new Set(s.presentIds)}
            />
          )}
        </div>
      ))}
    </div>
  );
}

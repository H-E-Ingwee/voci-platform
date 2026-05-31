"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { markAttendanceAction } from "@/app/actions/attendance";
import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";
import type { Profile } from "@/lib/types";

export function SessionAttendanceRoster({
  sessionId,
  sessionTitle,
  members,
  presentIds,
}: {
  sessionId: string;
  sessionTitle: string;
  members: Profile[];
  presentIds: Set<string>;
}) {
  const [pending, start] = useTransition();
  const router = useRouter();

  function toggle(userId: string, present: boolean) {
    const fd = new FormData();
    fd.set("session_id", sessionId);
    fd.set("user_id", userId);
    fd.set("status", present ? "absent" : "present");
    start(async () => {
      const res = await markAttendanceAction(fd);
      if (res.success) {
        showToast(present ? "Marked absent" : "Marked present", "success");
        router.refresh();
      } else showToast(res.error ?? "Failed", "error");
    });
  }

  return (
    <Panel className="mt-4">
      <p className="font-semibold text-[var(--voci-dark-blue)]">Attendance — {sessionTitle}</p>
      <div className="mt-3 space-y-2">
        {members.map((m) => {
          const present = presentIds.has(m.id);
          return (
            <div key={m.id} className="flex items-center justify-between rounded-xl bg-[var(--voci-light-blue)]/50 px-3 py-2">
              <span className="text-sm">{m.full_name}</span>
              <Button
                size="sm"
                variant={present ? "primary" : "outline"}
                disabled={pending}
                onClick={() => toggle(m.id, present)}
              >
                {present ? "Present" : "Mark present"}
              </Button>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

"use client";

import { useTransition } from "react";
import { checkInSessionAction } from "@/app/actions/attendance";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";

export function SessionCheckIn({ sessionId, checked }: { sessionId: string; checked: boolean }) {
  const [pending, start] = useTransition();

  return (
    <Button
      variant={checked ? "secondary" : "primary"}
      size="sm"
      disabled={pending || checked}
      onClick={() =>
        start(async () => {
          await checkInSessionAction(sessionId);
          showToast(checked ? "Already checked in" : "Checked in!", "success");
        })
      }
    >
      {checked ? "Checked in" : pending ? "…" : "Check in"}
    </Button>
  );
}

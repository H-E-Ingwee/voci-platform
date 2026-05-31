"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { checkInSessionAction } from "@/app/actions/attendance";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";

export function SessionCheckIn({ sessionId, checked }: { sessionId: string; checked: boolean }) {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <Button
      variant={checked ? "secondary" : "primary"}
      size="sm"
      disabled={pending || checked}
      onClick={() =>
        start(async () => {
          const res = await checkInSessionAction(sessionId);
          if (res.success) {
            showToast("Checked in!", "success");
            router.refresh();
          } else {
            showToast(res.error ?? "Check-in failed", "error");
          }
        })
      }
    >
      {checked ? "Checked in" : pending ? "…" : "Check in"}
    </Button>
  );
}

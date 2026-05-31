"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { reviewApplicationAction } from "@/app/actions/applications";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";

export function ApplicationReviewForm({ id }: { id: string }) {
  const [pending, start] = useTransition();
  const router = useRouter();

  function review(status: "approved" | "declined" | "waitlisted") {
    const fd = new FormData();
    fd.set("id", id);
    fd.set("status", status);
    start(async () => {
      const res = await reviewApplicationAction(fd);
      if (res.success) {
        showToast(`Application ${status}`, "success");
        router.refresh();
      } else {
        showToast(res.error ?? "Review failed", "error");
      }
    });
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
      <Button size="sm" disabled={pending} onClick={() => review("approved")}>
        {pending ? "…" : "Approve"}
      </Button>
      <Button size="sm" variant="outline" disabled={pending} onClick={() => review("waitlisted")}>
        Waitlist
      </Button>
      <Button size="sm" variant="danger" disabled={pending} onClick={() => review("declined")}>
        Decline
      </Button>
    </div>
  );
}

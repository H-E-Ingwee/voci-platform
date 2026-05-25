"use client";

import { useTransition } from "react";
import { reviewApplicationAction } from "@/app/actions/applications";
import { Button } from "@/components/ui/button";

export function ApplicationReviewForm({ id }: { id: string }) {
  const [pending, start] = useTransition();

  function review(status: "approved" | "declined" | "waitlisted") {
    const fd = new FormData();
    fd.set("id", id);
    fd.set("status", status);
    start(() => { void reviewApplicationAction(fd); });
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
      <Button size="sm" disabled={pending} onClick={() => review("approved")}>Approve</Button>
      <Button size="sm" variant="outline" disabled={pending} onClick={() => review("waitlisted")}>Waitlist</Button>
      <Button size="sm" variant="danger" disabled={pending} onClick={() => review("declined")}>Decline</Button>
    </div>
  );
}

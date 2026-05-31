"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitAssignmentAction } from "@/app/actions/submissions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { showToast } from "@/components/ui/toast";
import type { Submission } from "@/lib/types";

export function AssignmentSubmitForm({
  assignmentId,
  existing,
}: {
  assignmentId: string;
  existing?: Submission;
}) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState("");
  const router = useRouter();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("assignment_id", assignmentId);
    start(async () => {
      const res = await submitAssignmentAction(fd);
      if (res.success) {
        showToast("Assignment submitted!", "success");
        setMsg("Submitted!");
        router.refresh();
      } else {
        showToast(res.error ?? "Error", "error");
        setMsg(res.error ?? "Error");
      }
    });
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-4 rounded-2xl border border-[var(--voci-border)] bg-[var(--voci-light-blue)] p-5" encType="multipart/form-data">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-[var(--voci-dark-blue)]">Submit your assignment</p>
        <p className="text-sm text-[var(--voci-navy)]/70">Add notes, reflection, and a link to your recording.</p>
      </div>
      <Textarea
        name="content"
        placeholder="Reflection notes or transcript"
        defaultValue={existing?.content_text}
        rows={3}
      />
      <Input
        name="file_url"
        placeholder="Or paste audio/video link"
        defaultValue={existing?.file_url}
      />
      <Input name="file" type="file" accept="audio/*,video/*,.mp3,.mp4,.wav,.webm" />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? "Submitting…" : existing?.status === "submitted" ? "Update submission" : "Submit assignment"}
        </Button>
        {msg && <p className="text-sm text-[var(--voci-success)]">{msg}</p>}
      </div>
    </form>
  );
}

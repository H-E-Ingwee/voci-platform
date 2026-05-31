"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { createAssignmentAction } from "@/app/actions/assignments";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { showToast } from "@/components/ui/toast";

export function CreateAssignmentForm({ cohortId }: { cohortId: string }) {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <form
      className="mt-6 grid gap-3 rounded-xl bg-white/10 p-4 md:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("cohort_id", cohortId);
        start(async () => {
          const res = await createAssignmentAction(fd);
          if (res.success) {
            showToast("Assignment created", "success");
            (e.target as HTMLFormElement).reset();
            router.refresh();
          } else {
            showToast(res.error ?? "Failed to create assignment", "error");
          }
        });
      }}
    >
      <Input name="title" placeholder="Assignment title" required className="bg-white text-[var(--voci-navy)]" />
      <Input name="due_at" type="datetime-local" className="bg-white text-[var(--voci-navy)]" />
      <Input
        name="description"
        placeholder="Description / instructions"
        className="md:col-span-2 bg-white text-[var(--voci-navy)]"
      />
      <Button type="submit" disabled={pending} className="md:col-span-2 w-fit">
        {pending ? "Creating…" : "Add assignment"}
      </Button>
    </form>
  );
}

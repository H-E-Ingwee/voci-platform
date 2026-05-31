"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { createSessionAction } from "@/app/actions/sessions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { showToast } from "@/components/ui/toast";

export function CreateSessionForm() {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <form
      className="mt-6 grid gap-3 rounded-xl bg-white/10 p-4 md:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const res = await createSessionAction(new FormData(e.currentTarget));
          if (res.success) {
            showToast("Session created", "success");
            (e.target as HTMLFormElement).reset();
            router.refresh();
          } else {
            showToast(res.error ?? "Failed to create session", "error");
          }
        });
      }}
    >
      <Input name="title" placeholder="Session title" required className="bg-white text-[var(--voci-navy)]" />
      <Input name="pillar" placeholder="Pillar" className="bg-white text-[var(--voci-navy)]" />
      <Input name="starts_at" type="datetime-local" required className="bg-white text-[var(--voci-navy)]" />
      <Input name="meet_url" placeholder="Google Meet URL" className="bg-white text-[var(--voci-navy)]" />
      <Input name="description" placeholder="Description" className="md:col-span-2 bg-white text-[var(--voci-navy)]" />
      <Button type="submit" disabled={pending} className="md:col-span-2 w-fit">
        {pending ? "Creating…" : "Add session"}
      </Button>
    </form>
  );
}

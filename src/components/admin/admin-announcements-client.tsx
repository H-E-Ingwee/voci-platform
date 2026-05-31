"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { createAnnouncementAction } from "@/app/actions/announcements";
import { PageHeader } from "@/components/ui/page-header";
import { FormCard } from "@/components/ui/form-card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";
import { formatDateTime } from "@/lib/utils";

export function AdminAnnouncementsClient({
  announcements,
  cohortId,
}: {
  announcements: { id: string; title: string; body: string; published_at: string }[];
  cohortId: string;
}) {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <div>
      <PageHeader title="Announcements" description="Publish updates to the member portal." />

      <FormCard title="New announcement" className="mb-8">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            fd.set("cohort_id", cohortId);
            start(async () => {
              const res = await createAnnouncementAction(fd);
              if (res.success) {
                showToast("Published", "success");
                (e.target as HTMLFormElement).reset();
                router.refresh();
              } else showToast("error" in res ? res.error ?? "Error" : "Error", "error");
            });
          }}
        >
          <FormField label="Title" required>
            <Input name="title" required />
          </FormField>
          <FormField label="Body" required>
            <Textarea name="body" rows={4} required />
          </FormField>
          <Button type="submit" disabled={pending}>Publish</Button>
        </form>
      </FormCard>

      <div className="space-y-3">
        {announcements.map((a) => (
          <div key={a.id} className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="font-semibold">{a.title}</p>
            <p className="mt-1 text-sm text-[var(--voci-muted)]">{a.body}</p>
            <p className="mt-2 text-xs text-[var(--voci-muted)]">{formatDateTime(a.published_at)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

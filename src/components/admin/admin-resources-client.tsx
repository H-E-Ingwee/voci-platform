"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createResourceAction, deleteResourceAction } from "@/app/actions/resources";
import { showToast } from "@/components/ui/toast";
import type { ResourceItem } from "@/lib/data/portal";

export function AdminResourcesClient({
  resources,
  cohortId,
}: {
  resources: ResourceItem[];
  cohortId: string;
}) {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <div>
      <PageHeader title="Resources CMS" description="Publish curriculum materials for the cohort portal." />

      <Panel className="mb-8">
        <h2 className="font-semibold text-[var(--voci-dark-blue)]">Add resource</h2>
        <form
          className="mt-4 grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            fd.set("cohort_id", cohortId);
            start(async () => {
              const res = await createResourceAction(fd);
              if (res.success) {
                showToast("Resource published", "success");
                (e.target as HTMLFormElement).reset();
                router.refresh();
              } else showToast(res.error ?? "Failed", "error");
            });
          }}
        >
          <FormField label="Title" required>
            <Input name="title" required />
          </FormField>
          <FormField label="Type">
            <Select name="resource_type" defaultValue="Guide">
              <option>Guide</option>
              <option>Recap</option>
              <option>Worksheet</option>
              <option>Policy</option>
            </Select>
          </FormField>
          <FormField label="Pillar">
            <Input name="pillar" placeholder="Communication" />
          </FormField>
          <FormField label="URL">
            <Input name="url" type="url" placeholder="https://…" />
          </FormField>
          <FormField label="Audience">
            <Select name="audience" defaultValue="members">
              <option value="members">Members only</option>
              <option value="public">Public website</option>
            </Select>
          </FormField>
          <FormField label="File upload" className="sm:col-span-2">
            <Input name="file" type="file" />
          </FormField>
          <div>
            <Button type="submit" disabled={pending}>Publish</Button>
          </div>
        </form>
      </Panel>

      <div className="space-y-3">
        {resources.map((r) => (
          <Panel key={r.id} className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{r.title}</p>
                <Badge variant={r.audience === "public" ? "gold" : "outline"}>
                  {r.audience === "public" ? "Public" : "Members"}
                </Badge>
              </div>
              <p className="text-sm text-[var(--voci-muted)]">{r.pillar} · {r.resource_type}</p>
            </div>
            <Button
              size="sm"
              variant="danger"
              disabled={pending}
              onClick={() =>
                start(async () => {
                  const res = await deleteResourceAction(r.id);
                  if (res.success) {
                    showToast("Deleted", "success");
                    router.refresh();
                  }
                })
              }
            >
              Delete
            </Button>
          </Panel>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useTransition } from "react";
import { updateMemberRoleAction, inviteMemberAction } from "@/app/actions/members";
import { PageHeader } from "@/components/ui/page-header";
import { FormCard } from "@/components/ui/form-card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { showToast } from "@/components/ui/toast";
import type { Profile, UserRole } from "@/lib/types";

const ROLES: UserRole[] = ["founder", "elt", "cohort_coordinator", "hub_leader", "peer_leader", "member"];

export function AdminMembersClient({ members, cohortId }: { members: Profile[]; cohortId: string }) {
  const [pending, start] = useTransition();

  return (
    <div>
      <PageHeader title="Members" description="Invite members and manage roles." />

      <FormCard title="Invite member" className="mb-8">
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            fd.set("cohort_id", cohortId);
            start(async () => {
              const res = await inviteMemberAction(fd);
              if (res.success) {
                showToast("Invite sent", "success");
                (e.target as HTMLFormElement).reset();
              } else showToast("error" in res ? res.error ?? "Error" : "Error", "error");
            });
          }}
        >
          <FormField label="Full name" required>
            <Input name="full_name" required />
          </FormField>
          <FormField label="Email" required>
            <Input name="email" type="email" required />
          </FormField>
          <Button type="submit" disabled={pending}>Send invite</Button>
        </form>
      </FormCard>

      <div className="space-y-3">
        {members.map((m) => (
          <div key={m.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm">
            <div>
              <p className="font-semibold">{m.full_name}</p>
              <p className="text-sm text-[var(--voci-muted)]">{m.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="blue">{m.role}</Badge>
              <Select
                defaultValue={m.role}
                onChange={(e) => {
                  const fd = new FormData();
                  fd.set("user_id", m.id);
                  fd.set("role", e.target.value);
                  start(async () => {
                    const res = await updateMemberRoleAction(fd);
                    if ("success" in res && res.success) showToast("Role updated", "success");
                    else showToast("error" in res ? res.error ?? "Error" : "Error", "error");
                  });
                }}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </Select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

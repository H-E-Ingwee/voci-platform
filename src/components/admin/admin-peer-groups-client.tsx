"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { createPeerGroupAction, assignPeerGroupMemberAction } from "@/app/actions/peer-groups";
import { showToast } from "@/components/ui/toast";
import type { PeerGroupWithMembers } from "@/lib/data/portal";
import type { Profile } from "@/lib/types";

export function AdminPeerGroupsClient({
  groups,
  members,
  cohortId,
}: {
  groups: PeerGroupWithMembers[];
  members: Profile[];
  cohortId: string;
}) {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <div>
      <PageHeader title="Peer groups" description="Create groups and assign cohort members." />

      <Panel className="mb-8">
        <h2 className="font-semibold">Create group</h2>
        <form
          className="mt-4 grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            fd.set("cohort_id", cohortId);
            start(async () => {
              const res = await createPeerGroupAction(fd);
              if (res.success) {
                showToast("Group created", "success");
                router.refresh();
              } else showToast(res.error ?? "Failed", "error");
            });
          }}
        >
          <FormField label="Group name" required>
            <Input name="name" required />
          </FormField>
          <FormField label="Reading challenge">
            <Input name="reading_challenge" />
          </FormField>
          <Button type="submit" disabled={pending}>Create</Button>
        </form>
      </Panel>

      {groups.map((g) => (
        <Panel key={g.id} className="mb-4">
          <p className="font-semibold">{g.name}</p>
          <p className="text-sm text-[var(--voci-muted)]">{g.members.length} members</p>
          <form
            className="mt-4 flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              fd.set("group_id", g.id);
              start(async () => {
                const res = await assignPeerGroupMemberAction(fd);
                if (res.success) {
                  showToast("Member assigned", "success");
                  router.refresh();
                } else showToast(res.error ?? "Failed", "error");
              });
            }}
          >
            <Select name="user_id" className="min-w-[200px]" required>
              <option value="">Select member…</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>{m.full_name}</option>
              ))}
            </Select>
            <Button type="submit" size="sm" disabled={pending}>Assign</Button>
          </form>
        </Panel>
      ))}
    </div>
  );
}

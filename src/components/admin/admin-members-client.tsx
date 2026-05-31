"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  updateMemberRoleAction,
  inviteMemberAction,
  createMemberAccountAction,
} from "@/app/actions/members";
import { PageHeader } from "@/components/ui/page-header";
import { FormCard } from "@/components/ui/form-card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { showToast } from "@/components/ui/toast";
import type { Profile, UserRole } from "@/lib/types";

const ROLES: UserRole[] = ["founder", "elt", "cohort_coordinator", "hub_leader", "peer_leader", "member"];

export function AdminMembersClient({ members, cohortId }: { members: Profile[]; cohortId: string }) {
  const [pending, start] = useTransition();
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
  const router = useRouter();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      if (roleFilter !== "all" && m.role !== roleFilter) return false;
      if (!q) return true;
      return (
        m.full_name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        (m.sphere ?? "").toLowerCase().includes(q)
      );
    });
  }, [members, query, roleFilter]);

  return (
    <div>
      <PageHeader title="Members" description="Create portal accounts and manage member roles." />

      <FormCard title="Create member account" className="mb-8">
        <p className="mb-4 text-sm text-[var(--voci-muted)]">
          Creates a login-ready member account with email and password. They can sign in immediately.
        </p>
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            fd.set("cohort_id", cohortId);
            start(async () => {
              const res = await createMemberAccountAction(fd);
              if (res.success) {
                showToast("Member account created", "success");
                (e.target as HTMLFormElement).reset();
                router.refresh();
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
          <FormField label="Temporary password" required>
            <Input name="password" type="password" minLength={8} required placeholder="Min. 8 characters" />
          </FormField>
          <div className="flex items-end">
            <Button type="submit" disabled={pending}>
              Create account
            </Button>
          </div>
        </form>
      </FormCard>

      <FormCard title="Invite by email" className="mb-8">
        <p className="mb-4 text-sm text-[var(--voci-muted)]">
          Sends a Supabase invite email so the member sets their own password.
        </p>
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
                router.refresh();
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
          <Button type="submit" disabled={pending}>
            Send invite
          </Button>
        </form>
      </FormCard>

      <div className="mb-6 flex flex-wrap gap-3">
        <Input
          placeholder="Search name, email, sphere…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-xs bg-white"
        />
        <Select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value as UserRole | "all")}>
          <option value="all">All roles</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No members match" description="Create an account above or adjust your filters." />
      ) : (
      <div className="space-y-3">
        {filtered.map((m) => (
          <div key={m.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm">
            <div>
              <Link href={`/admin/members/${m.id}`} className="font-semibold text-[var(--voci-blue)] hover:underline">
                {m.full_name}
              </Link>
              <p className="text-sm text-[var(--voci-muted)]">{m.email}{m.sphere ? ` · ${m.sphere}` : ""}</p>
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
                    if ("success" in res && res.success) {
                      showToast("Role updated", "success");
                      router.refresh();
                    } else showToast("error" in res ? res.error ?? "Error" : "Error", "error");
                  });
                }}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}

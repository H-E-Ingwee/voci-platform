"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ApplicationReviewForm } from "@/components/admin/application-review";
import { reviewApplicationAction } from "@/app/actions/applications";
import { showToast } from "@/components/ui/toast";
import type { Application, ApplicationStatus } from "@/lib/types";

const TABS: Array<{ id: ApplicationStatus | "all"; label: string }> = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "approved", label: "Approved" },
  { id: "waitlisted", label: "Waitlisted" },
  { id: "declined", label: "Declined" },
];

function daysSince(date: string) {
  return Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
}

export function AdminApplicationsClient({ apps }: { apps: Application[] }) {
  const [tab, setTab] = useState<ApplicationStatus | "all">("pending");
  const [query, setQuery] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [pending, start] = useTransition();
  const router = useRouter();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apps.filter((a) => {
      if (tab !== "all" && a.status !== tab) return false;
      if (!q) return true;
      return (
        a.full_name.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.ref_code.toLowerCase().includes(q)
      );
    });
  }, [apps, tab, query]);

  function saveNotes(id: string) {
    const fd = new FormData();
    fd.set("id", id);
    fd.set("status", apps.find((a) => a.id === id)?.status ?? "pending");
    fd.set("notes", notes[id] ?? "");
    start(async () => {
      const res = await reviewApplicationAction(fd);
      if (res.success) {
        showToast("Notes saved", "success");
        router.refresh();
      } else showToast(res.error ?? "Failed", "error");
    });
  }

  return (
    <div>
      <PageHeader
        title="Applications"
        description="Target: 70% approval per cycle · 7-day response SLA"
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
              tab === t.id ? "bg-[var(--voci-blue)] text-white" : "bg-white text-[var(--voci-muted)]"
            }`}
          >
            {t.label}
            {t.id !== "all" && (
              <span className="ml-1 opacity-70">({apps.filter((a) => a.status === t.id).length})</span>
            )}
          </button>
        ))}
      </div>

      <Input
        placeholder="Search name, email, or ref code…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-6 max-w-md bg-white"
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No applications match"
          description={tab === "pending" ? "New submissions from the public form appear here." : "Try another filter or search term."}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((a) => {
            const age = daysSince(a.created_at);
            const slaBreached = a.status === "pending" && age >= 7;
            return (
              <Panel key={a.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[var(--voci-dark-blue)]">{a.full_name}</p>
                    <p className="text-sm text-[var(--voci-muted)]">{a.ref_code} · {a.email}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant={
                        a.status === "pending" ? "warning" : a.status === "approved" ? "success" : "outline"
                      }
                    >
                      {a.status}
                    </Badge>
                    {slaBreached && <Badge variant="red">SLA {age}d</Badge>}
                  </div>
                </div>
                <p className="mt-3 text-sm"><strong>Sphere:</strong> {a.sphere}</p>
                <p className="mt-1 text-sm"><strong>Why VOCI:</strong> {a.why_voci}</p>
                <div className="mt-4 space-y-2">
                  <label className="text-sm font-semibold">Review notes</label>
                  <Textarea
                    rows={2}
                    defaultValue={a.review_notes ?? ""}
                    onChange={(e) => setNotes((prev) => ({ ...prev, [a.id]: e.target.value }))}
                    placeholder="Internal notes for this applicant…"
                  />
                  <Button size="sm" variant="outline" disabled={pending} onClick={() => saveNotes(a.id)}>
                    Save notes
                  </Button>
                </div>
                <ApplicationReviewForm id={a.id} />
              </Panel>
            );
          })}
        </div>
      )}
    </div>
  );
}

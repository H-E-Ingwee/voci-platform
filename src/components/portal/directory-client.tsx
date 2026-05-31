"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import type { CohortPeer } from "@/lib/data/portal";

export function DirectoryClient({ peers }: { peers: CohortPeer[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return peers;
    return peers.filter(
      (p) =>
        p.full_name.toLowerCase().includes(q) ||
        (p.sphere ?? "").toLowerCase().includes(q)
    );
  }, [peers, query]);

  return (
    <div>
      <PageHeader
        title="Member directory"
        description="Meet your cohort — connect with peers in your sphere."
      />
      <Input
        placeholder="Search by name or sphere…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-6 max-w-md bg-white"
      />
      {filtered.length === 0 ? (
        <EmptyState
          title="No peers found"
          description={peers.length === 0 ? "Your cohort directory will populate as members join." : "Try a different search term."}
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <Panel key={p.id} className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--voci-blue)] text-lg font-bold text-white">
                {p.full_name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-[var(--voci-dark-blue)]">{p.full_name}</p>
                {p.sphere && <p className="text-sm text-[var(--voci-muted)]">{p.sphere}</p>}
              </div>
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}

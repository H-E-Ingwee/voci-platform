import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { ExternalLink } from "lucide-react";
import { getResources } from "@/lib/data/portal";

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <div>
      <PageHeader
        title="Resources"
        description="Member-only curriculum links, session recaps, and reference materials."
      />
      {resources.length === 0 ? (
        <EmptyState
          title="No resources yet"
          description="Session recaps and curriculum materials will appear here as they're published."
          actionLabel="View sessions"
          actionHref="/portal/sessions"
        />
      ) : (
        <div className="space-y-3">
          {resources.map((r) => {
            const href = r.url ?? r.file_path;
            return (
              <Panel key={r.id} className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap gap-2">
                    {r.pillar && <Badge variant="blue">{r.pillar}</Badge>}
                    <Badge variant="outline">{r.resource_type}</Badge>
                  </div>
                  <p className="mt-2 font-semibold text-[var(--voci-dark-blue)]">{r.title}</p>
                  {r.description && <p className="mt-1 text-sm text-[var(--voci-muted)]">{r.description}</p>}
                </div>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--voci-blue)]"
                  >
                    Open <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="text-sm text-[var(--voci-muted)]">Coming soon</span>
                )}
              </Panel>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { getAuditLog } from "@/lib/data/audit";
import { PageHeader } from "@/components/ui/page-header";
import { formatDateTime } from "@/lib/utils";

export default async function AdminAuditPage() {
  const logs = await getAuditLog();

  return (
    <div>
      <PageHeader title="Audit Log" description="Staff actions across the platform." />
      <div className="space-y-2">
        {logs.length === 0 ? (
          <p className="text-sm text-[var(--voci-muted)]">No audit entries yet (demo mode or no production activity).</p>
        ) : (
          logs.map((log: Record<string, unknown>) => (
            <div key={String(log.id)} className="rounded-xl bg-white p-4 text-sm shadow-sm">
              <p className="font-semibold">{String(log.action)} · {String(log.entity_type)}</p>
              <p className="text-[var(--voci-muted)]">
                {(log.profiles as { full_name?: string })?.full_name ?? "System"} · {formatDateTime(String(log.created_at))}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

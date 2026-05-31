import { getSessions } from "@/lib/data/portal";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import { CreateSessionForm } from "@/components/admin/create-session";

export default async function AdminSessionsPage() {
  const sessions = await getSessions();

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Session manager</h1>
      <CreateSessionForm />
      <div className="mt-8 space-y-3">
        {sessions.length === 0 ? (
          <p className="opacity-70">No sessions yet. Add one above.</p>
        ) : (
          sessions.map((s) => (
            <Card key={s.id} className="bg-white text-[var(--voci-navy)]">
              <p className="font-semibold">{s.title}</p>
              <p className="text-sm opacity-70">
                {formatDateTime(s.starts_at)} · {s.pillar}
              </p>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

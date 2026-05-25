import { demoStore } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import { CreateSessionForm } from "@/components/admin/create-session";

export default function AdminSessionsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Session manager</h1>
      <CreateSessionForm />
      <div className="mt-8 space-y-3">
        {demoStore.sessions.map((s) => (
          <Card key={s.id} className="bg-white text-[var(--voci-navy)]">
            <p className="font-semibold">{s.title}</p>
            <p className="text-sm opacity-70">{formatDateTime(s.starts_at)} · {s.pillar}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

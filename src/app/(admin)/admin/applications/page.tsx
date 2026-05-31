import { getApplications } from "@/lib/data/portal";
import { Card } from "@/components/ui/card";
import { ApplicationReviewForm } from "@/components/admin/application-review";

export default async function AdminApplicationsPage() {
  const apps = await getApplications();

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Applications</h1>
      <p className="mt-2 opacity-80">Target: 70% approval per cycle · 7-day response SLA</p>

      {apps.length === 0 ? (
        <p className="mt-8 opacity-70">No applications yet. Public form submissions appear here.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {apps.map((a) => (
            <Card key={a.id} className="bg-white text-[var(--voci-dark-blue)]">
              <div className="flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-semibold">{a.full_name}</p>
                  <p className="text-sm opacity-70">{a.ref_code} · {a.email}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                  a.status === "pending" ? "bg-amber-100 text-amber-800" :
                  a.status === "approved" ? "bg-green-100 text-green-800" :
                  "bg-gray-100"
                }`}>{a.status}</span>
              </div>
              <p className="mt-3 text-sm"><strong>Sphere:</strong> {a.sphere}</p>
              <p className="mt-1 text-sm"><strong>Why VOCI:</strong> {a.why_voci}</p>
              <ApplicationReviewForm id={a.id} />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

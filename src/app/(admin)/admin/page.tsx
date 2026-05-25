import Link from "next/link";
import { demoStore } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";

export default function AdminOverview() {
  const pending = demoStore.applications.filter((a) => a.status === "pending").length;

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Admin Overview</h1>
      <p className="mt-2 opacity-80">MUT Cohort 1 — Foundation Phase operations</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white/10 text-white border-white/10">
          <p className="text-3xl font-bold">{pending}</p>
          <p className="text-sm opacity-80">Pending applications</p>
        </Card>
        <Card className="bg-white/10 text-white border-white/10">
          <p className="text-3xl font-bold">{demoStore.sessions.length}</p>
          <p className="text-sm opacity-80">Sessions</p>
        </Card>
        <Card className="bg-white/10 text-white border-white/10">
          <p className="text-3xl font-bold">{demoStore.submissions.length}</p>
          <p className="text-sm opacity-80">Submissions</p>
        </Card>
        <Card className="bg-white/10 text-white border-white/10">
          <p className="text-3xl font-bold">{demoStore.partnerInquiries.length}</p>
          <p className="text-sm opacity-80">Partner inquiries</p>
        </Card>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/applications" className="rounded-lg bg-[var(--voci-gold)] px-4 py-2 text-sm font-semibold text-[var(--voci-navy)]">
          Review applications
        </Link>
        <Link href="/admin/impact" className="rounded-lg border border-white/30 px-4 py-2 text-sm">
          Export impact report
        </Link>
      </div>
    </div>
  );
}

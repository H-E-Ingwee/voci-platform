import Link from "next/link";
import { demoStore } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";
import { attendanceTier } from "@/lib/types";

export default function AdminImpactPage() {
  let checkins = 0;
  demoStore.attendance.forEach((s) => { checkins += s.size; });
  const sessions = demoStore.sessions.length;
  const members = [...demoStore.profiles.values()].filter((p) => p.role === "member").length;
  const avg = sessions && members ? Math.round((checkins / (sessions * members)) * 100) : 0;

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Impact snapshot</h1>
      <p className="mt-2 opacity-80">Export metrics for Progress & Impact reports</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-white/10 border-white/10 text-white">
          <p className="text-3xl font-bold">{members}</p>
          <p className="text-sm opacity-80">Active members (demo)</p>
        </Card>
        <Card className="bg-white/10 border-white/10 text-white">
          <p className="text-3xl font-bold">{sessions}</p>
          <p className="text-sm opacity-80">Sessions delivered</p>
        </Card>
        <Card className="bg-white/10 border-white/10 text-white">
          <p className="text-3xl font-bold">{avg}%</p>
          <p className="text-sm opacity-80">Avg attendance · {attendanceTier(avg)}</p>
        </Card>
        <Card className="bg-white/10 border-white/10 text-white">
          <p className="text-3xl font-bold">{demoStore.hubPosts.length}</p>
          <p className="text-sm opacity-80">Hub posts</p>
        </Card>
        <Card className="bg-white/10 border-white/10 text-white">
          <p className="text-3xl font-bold">{demoStore.voiceAssessments.length}</p>
          <p className="text-sm opacity-80">Voice assessments</p>
        </Card>
        <Card className="bg-white/10 border-white/10 text-white">
          <p className="text-3xl font-bold">{demoStore.applications.length}</p>
          <p className="text-sm opacity-80">Applications total</p>
        </Card>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="/api/impact/export?format=csv"
          className="rounded-lg bg-[var(--voci-gold)] px-6 py-3 text-sm font-semibold text-[var(--voci-navy)]"
        >
          Download CSV
        </a>
        <a
          href="/api/impact/export?format=json"
          className="rounded-lg border border-white/30 px-6 py-3 text-sm"
        >
          Download JSON
        </a>
        <Link href="/admin/impact/print" className="rounded-lg border border-white/30 px-6 py-3 text-sm">
          Print report view
        </Link>
      </div>
    </div>
  );
}

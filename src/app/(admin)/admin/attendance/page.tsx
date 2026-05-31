import { getAttendanceStats } from "@/lib/data/portal";
import { Card } from "@/components/ui/card";

export default async function AdminAttendancePage() {
  const memberStats = await getAttendanceStats();

  const tierColors = {
    exemplary: "text-green-400",
    satisfactory: "text-[var(--voci-gold)]",
    at_risk: "text-amber-400",
    critical: "text-red-400",
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Attendance dashboard</h1>
      <p className="mt-2 opacity-80">
        Policy tiers: 90%+ exemplary · 70–89% satisfactory · 50–69% at risk · &lt;50% critical
      </p>
      <div className="mt-8 space-y-3">
        {memberStats.length === 0 ? (
          <p className="opacity-70">No member attendance data yet.</p>
        ) : (
          memberStats.map(({ member, rate, tier, present, total }) => (
            <Card key={member.id} className="flex items-center justify-between gap-4 bg-white text-[var(--voci-navy)]">
              <span className="font-medium">{member.full_name}</span>
              <span>
                <span className={`font-bold ${tierColors[tier]}`}>{rate}%</span>
                <span className="ml-2 text-sm opacity-70">
                  ({present}/{total}) · {tier.replace("_", " ")}
                </span>
              </span>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

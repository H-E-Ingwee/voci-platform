import { demoStore } from "@/lib/demo-store";
import { attendanceTier } from "@/lib/types";
import { Card } from "@/components/ui/card";

export default function AdminAttendancePage() {
  const members = [...demoStore.profiles.values()].filter((p) => p.role === "member");
  const sessionCount = demoStore.sessions.length;

  const memberStats = members.map((m) => {
    let present = 0;
    demoStore.attendance.forEach((set) => {
      if (set.has(m.id)) present++;
    });
    const rate = sessionCount ? Math.round((present / sessionCount) * 100) : 0;
    return { member: m, rate, tier: attendanceTier(rate), present, total: sessionCount };
  });

  const tierColors = {
    exemplary: "text-green-400",
    satisfactory: "text-[var(--voci-gold)]",
    at_risk: "text-amber-400",
    critical: "text-red-400",
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Attendance dashboard</h1>
      <p className="mt-2 opacity-80">Policy tiers: 90%+ exemplary · 70–89% satisfactory · 50–69% at risk · &lt;50% critical</p>
      <div className="mt-8 space-y-3">
        {memberStats.map(({ member, rate, tier, present, total }) => (
          <Card key={member.id} className="bg-white text-[var(--voci-navy)] flex justify-between items-center">
            <span className="font-medium">{member.full_name}</span>
            <span>
              <span className={`font-bold ${tierColors[tier]}`}>{rate}%</span>
              <span className="ml-2 text-sm opacity-70">({present}/{total}) · {tier.replace("_", " ")}</span>
            </span>
          </Card>
        ))}
      </div>
    </div>
  );
}

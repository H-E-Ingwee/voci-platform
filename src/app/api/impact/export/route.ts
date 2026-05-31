import { NextResponse } from "next/server";
import { getCurrentProfile } from "@/lib/auth";
import { getImpactMetrics } from "@/lib/data/portal";
import { isStaff } from "@/lib/types";

export async function GET(request: Request) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") ?? "csv";
  const metrics = await getImpactMetrics();

  const rows = [
    ["Metric", "Value"],
    ["Active members", String(metrics.members)],
    ["Sessions delivered", String(metrics.sessions)],
    ["Pending applications", String(metrics.pendingApplications)],
    ["Total applications", String(metrics.applications)],
    ["Hub posts", String(metrics.hubPosts)],
    ["Avg attendance %", String(metrics.avgAttendance)],
    ["Attendance tier", metrics.attendanceTier],
    ["Voice assessments", String(metrics.voiceAssessments)],
    ["Partner inquiries", String(metrics.partnerInquiries)],
    ["Contact messages", String(metrics.contactMessages)],
  ];

  if (format === "json") {
    return NextResponse.json(Object.fromEntries(rows.slice(1)));
  }

  const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="voci-impact-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}

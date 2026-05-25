import { NextResponse } from "next/server";
import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { isStaff } from "@/lib/types";
import { attendanceTier } from "@/lib/types";

export async function GET(request: Request) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") ?? "csv";

  const memberCount = demoStore.profiles.size;
  const sessionCount = demoStore.sessions.length;
  const applicationPending = demoStore.applications.filter((a) => a.status === "pending").length;
  const hubPosts = demoStore.hubPosts.length;

  let totalCheckins = 0;
  demoStore.attendance.forEach((set) => {
    totalCheckins += set.size;
  });
  const avgAttendance =
    sessionCount > 0 ? Math.round((totalCheckins / (sessionCount * memberCount)) * 100) : 0;

  const rows = [
    ["Metric", "Value"],
    ["Members (demo)", String(memberCount)],
    ["Sessions delivered", String(sessionCount)],
    ["Pending applications", String(applicationPending)],
    ["Hub posts", String(hubPosts)],
    ["Avg attendance %", String(avgAttendance)],
    ["Attendance tier", attendanceTier(avgAttendance)],
    ["Voice assessments", String(demoStore.voiceAssessments.length)],
    ["Partner inquiries", String(demoStore.partnerInquiries.length)],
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

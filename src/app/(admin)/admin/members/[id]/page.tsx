import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { Panel, StatPanel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { getMember360 } from "@/lib/data/portal";
import { VOICE_LEVEL_NAMES } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default async function Member360Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getMember360(id);
  if (!data) notFound();

  const { member, attendanceRate, attendanceTier, present, totalSessions, submissions, assessments, hubPostCount } = data;
  const latestAssessment = assessments[0];

  return (
    <div>
      <PageHeader
        title={member.full_name}
        description={`${member.email} · ${member.sphere ?? "No sphere"}`}
        action={
          <Link href="/admin/members" className="text-sm font-semibold text-[var(--voci-blue)]">
            ← All members
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatPanel label="Attendance" value={`${attendanceRate}%`} hint={`${present}/${totalSessions} sessions · ${attendanceTier.replace("_", " ")}`} />
        <StatPanel label="Submissions" value={submissions.length} accent="blue" />
        <StatPanel label="Hub posts" value={hubPostCount} />
        <StatPanel
          label="Voice level"
          value={latestAssessment ? `L${latestAssessment.voice_level}` : "—"}
          hint={latestAssessment ? VOICE_LEVEL_NAMES[latestAssessment.voice_level] : "Not assessed"}
          accent="blue"
        />
      </div>

      <Panel className="mt-8">
        <p className="font-semibold text-[var(--voci-dark-blue)]">Recent submissions</p>
        {submissions.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--voci-muted)]">No submissions yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {submissions.slice(0, 5).map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <Link href={`/admin/assignments?submission=${s.id}`} className="font-medium text-[var(--voci-blue)] hover:underline">
                  {(s as { assignment_title?: string; assignment_id: string }).assignment_title ??
                    `Assignment ${s.assignment_id.slice(0, 8)}…`}
                </Link>
                <Badge variant={s.status === "graded" ? "success" : "outline"}>{s.status}</Badge>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      {latestAssessment && (
        <Panel className="mt-4">
          <p className="font-semibold">Latest voice assessment</p>
          <p className="mt-2 text-sm text-[var(--voci-muted)]">
            {formatDate(latestAssessment.created_at)} — Score {latestAssessment.total_score}/40
          </p>
        </Panel>
      )}
    </div>
  );
}

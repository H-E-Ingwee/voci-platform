import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { Card, CardTitle } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import { VOICE_LEVEL_NAMES } from "@/lib/types";
export default async function PortalDashboard() {
  const profile = await getCurrentProfile();
  const upcoming = [...demoStore.sessions]
    .filter((s) => new Date(s.starts_at) >= new Date())
    .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime())[0];

  const myAssessment = demoStore.voiceAssessments.find((a) => a.user_id === profile?.id);
  const announcements = demoStore.announcements;

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Welcome, {profile?.full_name.split(" ")[0]}</h1>
      <p className="mt-1 text-[var(--voci-navy)]/70">{demoStore.cohort.name}</p>

      {announcements[0] && (
        <Card className="mt-6 border-l-4 border-l-[var(--voci-gold)]">
          <p className="text-xs font-semibold uppercase text-[var(--voci-gold)]">Announcement</p>
          <CardTitle className="mt-1">{announcements[0].title}</CardTitle>
          <p className="mt-2 text-sm">{announcements[0].body}</p>
        </Card>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {upcoming && (
          <Card>
            <CardTitle>Next session</CardTitle>
            <p className="mt-2 font-medium">{upcoming.title}</p>
            <p className="text-sm text-[var(--voci-navy)]/70">{formatDateTime(upcoming.starts_at)}</p>
            {upcoming.meet_url && (
              <a href={upcoming.meet_url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-[var(--voci-gold)] hover:underline">
                Join Google Meet →
              </a>
            )}
          </Card>
        )}
        <Card>
          <CardTitle>Assignments</CardTitle>
          <p className="mt-2 text-3xl font-bold">{demoStore.assignments.length}</p>
          <Link href="/portal/assignments" className="mt-2 inline-block text-sm font-semibold hover:underline">
            View & submit →
          </Link>
        </Card>
        <Card>
          <CardTitle>Your Voice Level</CardTitle>
          {myAssessment ? (
            <>
              <p className="mt-2 text-2xl font-bold text-[var(--voci-gold)]">
                Level {myAssessment.voice_level} — {VOICE_LEVEL_NAMES[myAssessment.voice_level]}
              </p>
              <p className="text-sm text-[var(--voci-navy)]/70">Score: {myAssessment.total_score}/40</p>
            </>
          ) : (
            <p className="mt-2 text-sm text-[var(--voci-navy)]/70">Assessment pending from your coordinator.</p>
          )}
          <Link href="/portal/growth" className="mt-2 inline-block text-sm font-semibold hover:underline">
            My growth →
          </Link>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="font-display text-xl font-bold">Quick links</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/portal/sessions" className="rounded-lg bg-white px-4 py-2 text-sm font-medium shadow-sm">Sessions</Link>
          <Link href="/portal/hubs" className="rounded-lg bg-white px-4 py-2 text-sm font-medium shadow-sm">Hubs</Link>
          <Link href="/portal/peer-groups" className="rounded-lg bg-white px-4 py-2 text-sm font-medium shadow-sm">Peer groups</Link>
        </div>
      </div>
    </div>
  );
}

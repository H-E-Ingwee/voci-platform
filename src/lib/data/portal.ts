import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import type {
  Application,
  Assignment,
  Cohort,
  Hub,
  HubPost,
  Profile,
  Session,
  Submission,
  VoiceAssessment,
} from "@/lib/types";

const COHORT_ID = "b0000000-0000-4000-8000-000000000001";

export async function getActiveCohort(): Promise<Cohort> {
  if (isDemoMode) return demoStore.cohort;
  const supabase = await createClient();
  const { data } = await supabase.from("cohorts").select("*").eq("is_active", true).limit(1).single();
  return (data as Cohort) ?? demoStore.cohort;
}

export async function getSessions(): Promise<Session[]> {
  if (isDemoMode) return [...demoStore.sessions];
  const supabase = await createClient();
  const { data } = await supabase.from("sessions").select("*").order("starts_at");
  return (data as Session[]) ?? [];
}

export async function getAssignments(): Promise<Assignment[]> {
  if (isDemoMode) return [...demoStore.assignments];
  const supabase = await createClient();
  const { data } = await supabase.from("assignments").select("*");
  return (data as Assignment[]) ?? [];
}

export async function getSubmissions(userId?: string): Promise<Submission[]> {
  if (isDemoMode) {
    if (userId) return demoStore.submissions.filter((s) => s.user_id === userId);
    return [...demoStore.submissions];
  }
  const supabase = await createClient();
  let q = supabase.from("submissions").select("*");
  if (userId) q = q.eq("user_id", userId);
  const { data } = await q;
  return (data as Submission[]) ?? [];
}

export async function getHubs(): Promise<Hub[]> {
  if (isDemoMode) return [...demoStore.hubs];
  const supabase = await createClient();
  const { data } = await supabase.from("hubs").select("*");
  return (data as Hub[]) ?? [];
}

export async function getHubPosts(hubId?: string): Promise<HubPost[]> {
  if (isDemoMode) {
    if (hubId) return demoStore.hubPosts.filter((p) => p.hub_id === hubId);
    return [...demoStore.hubPosts];
  }
  const supabase = await createClient();
  let q = supabase.from("hub_posts").select("*, profiles(full_name)").order("created_at", { ascending: false });
  if (hubId) q = q.eq("hub_id", hubId);
  const { data } = await q;
  return (data ?? []).map((row: Record<string, unknown>) => ({
    id: String(row.id),
    hub_id: String(row.hub_id),
    author_id: String(row.author_id),
    author_name: (row.profiles as { full_name?: string })?.full_name,
    title: row.title ? String(row.title) : undefined,
    body: String(row.body),
    created_at: String(row.created_at),
  }));
}

export async function getAnnouncements() {
  if (isDemoMode) return [...demoStore.announcements];
  const supabase = await createClient();
  const { data } = await supabase.from("announcements").select("*").order("published_at", { ascending: false });
  return data ?? [];
}

export async function getApplications(): Promise<Application[]> {
  if (isDemoMode) return [...demoStore.applications];
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data } = await admin.from("applications").select("*").order("created_at", { ascending: false });
  return (data as Application[]) ?? [];
}

export async function getVoiceAssessments(userId?: string): Promise<VoiceAssessment[]> {
  if (isDemoMode) {
    if (userId) return demoStore.voiceAssessments.filter((a) => a.user_id === userId);
    return [...demoStore.voiceAssessments];
  }
  const supabase = await createClient();
  let q = supabase.from("voice_assessments").select("*").order("created_at", { ascending: false });
  if (userId) q = q.eq("user_id", userId);
  const { data } = await q;
  return (data as VoiceAssessment[]) ?? [];
}

export async function getAttendanceMap(userId: string): Promise<Record<string, boolean>> {
  if (isDemoMode) {
    const map: Record<string, boolean> = {};
    for (const s of demoStore.sessions) {
      map[s.id] = demoStore.attendance.get(s.id)?.has(userId) ?? false;
    }
    return map;
  }
  const supabase = await createClient();
  const { data } = await supabase.from("attendance").select("session_id").eq("user_id", userId);
  const map: Record<string, boolean> = {};
  for (const row of data ?? []) map[String(row.session_id)] = true;
  return map;
}

export async function getMembers(): Promise<Profile[]> {
  if (isDemoMode) return [...demoStore.profiles.values()];
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data } = await admin.from("profiles").select("*").order("full_name");
  return (data as Profile[]) ?? [];
}

export async function getNotificationReads(userId: string): Promise<string[]> {
  if (isDemoMode) return [];
  const supabase = await createClient();
  const { data } = await supabase.from("notification_reads").select("announcement_id").eq("user_id", userId);
  return (data ?? []).map((r) => String(r.announcement_id));
}

export { COHORT_ID };

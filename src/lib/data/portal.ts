import { isDemoMode } from "@/lib/config";
import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { isStaff, attendanceTier } from "@/lib/types";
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

async function getMemberCohortId(userId: string): Promise<string | null> {
  if (!hasAdminClient()) return null;
  const admin = createAdminClient();
  const { data } = await admin
    .from("memberships")
    .select("cohort_id")
    .eq("user_id", userId)
    .eq("status", "active")
    .limit(1)
    .maybeSingle();
  return data?.cohort_id ?? null;
}

async function scopedAdminRead<T>(
  table: string,
  orderBy?: { column: string; ascending?: boolean }
): Promise<T[]> {
  if (!hasAdminClient()) return [];
  const profile = await getCurrentProfile();
  if (!profile) return [];
  const admin = createAdminClient();
  let query = admin.from(table).select("*");
  if (!isStaff(profile.role)) {
    const cohortId = await getMemberCohortId(profile.id);
    if (!cohortId) return [];
    query = query.eq("cohort_id", cohortId);
  }
  if (orderBy) query = query.order(orderBy.column, { ascending: orderBy.ascending ?? true });
  const { data, error } = await query;
  if (error) console.error(`[portal] ${table}:`, error.message);
  return (data as T[]) ?? [];
}

export async function getActiveCohort(): Promise<Cohort> {
  if (isDemoMode) return demoStore.cohort;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cohorts")
    .select("*")
    .eq("is_active", true)
    .limit(1)
    .maybeSingle();
  if (error) console.error("[portal] cohorts:", error.message);
  if (data) return data as Cohort;
  if (hasAdminClient()) {
    const admin = createAdminClient();
    const { data: fallback } = await admin.from("cohorts").select("*").limit(1).maybeSingle();
    if (fallback) return fallback as Cohort;
  }
  return demoStore.cohort;
}

export async function getSessions(): Promise<Session[]> {
  if (isDemoMode) return [...demoStore.sessions];
  const supabase = await createClient();
  const { data, error } = await supabase.from("sessions").select("*").order("starts_at");
  if (!error && data?.length) return data as Session[];
  return scopedAdminRead<Session>("sessions", { column: "starts_at" });
}

export async function getAssignments(): Promise<Assignment[]> {
  if (isDemoMode) return [...demoStore.assignments];
  const supabase = await createClient();
  const { data, error } = await supabase.from("assignments").select("*");
  if (!error && data?.length) return data as Assignment[];
  return scopedAdminRead<Assignment>("assignments");
}

export async function getSubmissions(userId?: string): Promise<Submission[]> {
  if (isDemoMode) {
    if (userId) return demoStore.submissions.filter((s) => s.user_id === userId);
    return [...demoStore.submissions];
  }
  const supabase = await createClient();
  let q = supabase.from("submissions").select("*");
  if (userId) q = q.eq("user_id", userId);
  const { data, error } = await q;
  if (error) console.error("[portal] submissions:", error.message);
  if (data?.length || userId) return (data as Submission[]) ?? [];
  if (hasAdminClient() && !userId) {
    const admin = createAdminClient();
    const { data: all } = await admin.from("submissions").select("*");
    return (all as Submission[]) ?? [];
  }
  return [];
}

export async function getSubmissionsForGrading(): Promise<
  Array<Submission & { assignment_title?: string; member_name?: string }>
> {
  if (isDemoMode) {
    return demoStore.submissions
      .filter((s) => s.status === "submitted" || s.status === "graded")
      .map((s) => ({
        ...s,
        assignment_title: demoStore.assignments.find((a) => a.id === s.assignment_id)?.title,
        member_name: demoStore.profiles.get(s.user_id)?.full_name,
      }));
  }
  const admin = hasAdminClient() ? createAdminClient() : await createClient();
  const { data: subs, error } = await admin
    .from("submissions")
    .select("*")
    .in("status", ["submitted", "graded"])
    .order("submitted_at", { ascending: false });
  if (error) {
    console.error("[portal] grading submissions:", error.message);
    return [];
  }
  if (!subs?.length) return [];

  const assignmentIds = [...new Set(subs.map((s) => String(s.assignment_id)))];
  const userIds = [...new Set(subs.map((s) => String(s.user_id)))];

  const [{ data: assignments }, { data: profiles }] = await Promise.all([
    admin.from("assignments").select("id, title").in("id", assignmentIds),
    admin.from("profiles").select("id, full_name").in("id", userIds),
  ]);

  const assignmentMap = new Map((assignments ?? []).map((a) => [String(a.id), String(a.title)]));
  const profileMap = new Map((profiles ?? []).map((p) => [String(p.id), String(p.full_name)]));

  return subs.map((row) => ({
    id: String(row.id),
    assignment_id: String(row.assignment_id),
    user_id: String(row.user_id),
    status: row.status as Submission["status"],
    content_text: row.content_text ? String(row.content_text) : undefined,
    file_url: row.file_url ? String(row.file_url) : undefined,
    grade: row.grade != null ? Number(row.grade) : undefined,
    feedback: row.feedback ? String(row.feedback) : undefined,
    submitted_at: row.submitted_at ? String(row.submitted_at) : undefined,
    graded_at: row.graded_at ? String(row.graded_at) : undefined,
    assignment_title: assignmentMap.get(String(row.assignment_id)),
    member_name: profileMap.get(String(row.user_id)),
  }));
}

export async function getHubs(): Promise<Hub[]> {
  if (isDemoMode) return [...demoStore.hubs];
  const supabase = await createClient();
  const { data, error } = await supabase.from("hubs").select("*");
  if (error) console.error("[portal] hubs:", error.message);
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
  const { data, error } = await q;
  if (error) console.error("[portal] hub_posts:", error.message);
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
  const { data, error } = await supabase
    .from("announcements")
    .select("*")
    .order("published_at", { ascending: false });
  if (!error && data?.length) return data;
  return scopedAdminRead<Record<string, unknown>>("announcements", {
    column: "published_at",
    ascending: false,
  });
}

export async function getApplications(): Promise<Application[]> {
  if (isDemoMode) return [...demoStore.applications];
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data, error } = await admin.from("applications").select("*").order("created_at", { ascending: false });
  if (error) console.error("[portal] applications:", error.message);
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
  const { data, error } = await q;
  if (error) console.error("[portal] voice_assessments:", error.message);
  if (data?.length || userId) return (data as VoiceAssessment[]) ?? [];
  if (hasAdminClient()) {
    const admin = createAdminClient();
    const { data: all } = await admin.from("voice_assessments").select("*").order("created_at", { ascending: false });
    return (all as VoiceAssessment[]) ?? [];
  }
  return [];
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
  const { data, error } = await supabase.from("attendance").select("session_id").eq("user_id", userId);
  if (error) console.error("[portal] attendance:", error.message);
  const map: Record<string, boolean> = {};
  for (const row of data ?? []) map[String(row.session_id)] = true;
  return map;
}

export async function getAttendanceStats(): Promise<
  Array<{ member: Profile; rate: number; tier: ReturnType<typeof attendanceTier>; present: number; total: number }>
> {
  if (isDemoMode) {
    const members = [...demoStore.profiles.values()].filter((p) => p.role === "member");
    const sessionCount = demoStore.sessions.length;
    return members.map((m) => {
      let present = 0;
      demoStore.attendance.forEach((set) => {
        if (set.has(m.id)) present++;
      });
      const rate = sessionCount ? Math.round((present / sessionCount) * 100) : 0;
      return { member: m, rate, tier: attendanceTier(rate), present, total: sessionCount };
    });
  }

  const [members, sessions] = await Promise.all([
    getMembers().then((m) => m.filter((p) => p.role === "member")),
    getSessions(),
  ]);
  const sessionIds = sessions.map((s) => s.id);
  const sessionCount = sessionIds.length;

  if (!hasAdminClient() || sessionCount === 0) {
    return members.map((m) => ({ member: m, rate: 0, tier: attendanceTier(0), present: 0, total: sessionCount }));
  }

  const admin = createAdminClient();
  const { data: rows } = await admin
    .from("attendance")
    .select("user_id, session_id")
    .in("session_id", sessionIds)
    .eq("status", "present");

  const counts = new Map<string, number>();
  for (const row of rows ?? []) {
    counts.set(String(row.user_id), (counts.get(String(row.user_id)) ?? 0) + 1);
  }

  return members.map((m) => {
    const present = counts.get(m.id) ?? 0;
    const rate = sessionCount ? Math.round((present / sessionCount) * 100) : 0;
    return { member: m, rate, tier: attendanceTier(rate), present, total: sessionCount };
  });
}

export async function getMembers(): Promise<Profile[]> {
  if (isDemoMode) return [...demoStore.profiles.values()];
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data, error } = await admin.from("profiles").select("*").order("full_name");
  if (error) console.error("[portal] profiles:", error.message);
  return (data as Profile[]) ?? [];
}

export async function getNotificationReads(userId: string): Promise<string[]> {
  if (isDemoMode) return [];
  const supabase = await createClient();
  const { data, error } = await supabase.from("notification_reads").select("announcement_id").eq("user_id", userId);
  if (error) console.error("[portal] notification_reads:", error.message);
  return (data ?? []).map((r) => String(r.announcement_id));
}

export async function getImpactMetrics() {
  if (isDemoMode) {
    let checkins = 0;
    demoStore.attendance.forEach((s) => {
      checkins += s.size;
    });
    const sessions = demoStore.sessions.length;
    const members = [...demoStore.profiles.values()].filter((p) => p.role === "member").length;
    const avg = sessions && members ? Math.round((checkins / (sessions * members)) * 100) : 0;
    return {
      members,
      sessions,
      applications: demoStore.applications.length,
      pendingApplications: demoStore.applications.filter((a) => a.status === "pending").length,
      hubPosts: demoStore.hubPosts.length,
      voiceAssessments: demoStore.voiceAssessments.length,
      partnerInquiries: demoStore.partnerInquiries.length,
      contactMessages: 0,
      avgAttendance: avg,
      attendanceTier: attendanceTier(avg),
    };
  }

  if (!hasAdminClient()) {
    return {
      members: 0,
      sessions: 0,
      applications: 0,
      pendingApplications: 0,
      hubPosts: 0,
      voiceAssessments: 0,
      partnerInquiries: 0,
      contactMessages: 0,
      avgAttendance: 0,
      attendanceTier: attendanceTier(0),
    };
  }

  const admin = createAdminClient();

  async function countTable(table: string, filter?: { column: string; value: string }) {
    let q = admin.from(table).select("*", { count: "exact", head: true });
    if (filter) q = q.eq(filter.column, filter.value);
    const { count, error } = await q;
    if (error) {
      console.error(`[portal] ${table}:`, error.message);
      return 0;
    }
    return count ?? 0;
  }

  const [
    members,
    sessions,
    applications,
    pendingApplications,
    hubPosts,
    voiceAssessments,
    partnerInquiries,
    contactMessages,
    { data: attendanceRows },
  ] = await Promise.all([
    countTable("profiles", { column: "role", value: "member" }),
    countTable("sessions"),
    countTable("applications"),
    countTable("applications", { column: "status", value: "pending" }),
    countTable("hub_posts"),
    countTable("voice_assessments"),
    countTable("partner_inquiries"),
    countTable("contact_messages"),
    admin.from("attendance").select("session_id, user_id").eq("status", "present"),
  ]);

  const memberCount = members;
  const sessionCount = sessions;
  const checkins = attendanceRows?.length ?? 0;
  const avg =
    sessionCount && memberCount ? Math.round((checkins / (sessionCount * memberCount)) * 100) : 0;

  return {
    members: memberCount,
    sessions: sessionCount,
    applications: applications,
    pendingApplications: pendingApplications,
    hubPosts: hubPosts,
    voiceAssessments: voiceAssessments,
    partnerInquiries: partnerInquiries,
    contactMessages: contactMessages,
    avgAttendance: avg,
    attendanceTier: attendanceTier(avg),
  };
}

export { COHORT_ID };

import { isDemoMode } from "@/lib/config";
import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { isStaff, attendanceTier } from "@/lib/types";
import { COHORT_COPY } from "@/lib/content/brand";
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
  HubComment,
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

export async function getHubPosts(hubId?: string, options?: { includeHidden?: boolean }): Promise<HubPost[]> {
  if (isDemoMode) {
    let posts = hubId ? demoStore.hubPosts.filter((p) => p.hub_id === hubId) : [...demoStore.hubPosts];
    if (!options?.includeHidden) posts = posts.filter((p) => (p.status ?? "active") !== "hidden");
    return posts.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }
  const supabase = await createClient();
  let q = supabase
    .from("hub_posts")
    .select("*, author:profiles!hub_posts_author_id_fkey(full_name)")
    .order("created_at", { ascending: false });
  if (hubId) q = q.eq("hub_id", hubId);
  const { data, error } = await q;
  if (error) console.error("[portal] hub_posts:", error.message);
  const posts = (data ?? [])
    .map((row: Record<string, unknown>) => ({
      id: String(row.id),
      hub_id: String(row.hub_id),
      author_id: String(row.author_id),
      author_name: (row.author as { full_name?: string })?.full_name,
      title: row.title ? String(row.title) : undefined,
      body: String(row.body),
      image_url: row.image_url ? String(row.image_url) : undefined,
      created_at: String(row.created_at),
      pinned: Boolean(row.pinned),
      status: (row.status as HubPost["status"]) ?? "active",
    }))
    .filter((p) => options?.includeHidden || (p.status ?? "active") !== "hidden");
  return posts.sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });
}

export async function getHubPostComments(postIds: string[]) {
  if (!postIds.length) return [] as HubComment[];
  if (isDemoMode) {
    return demoStore.hubComments
      .filter((c) => postIds.includes(c.post_id))
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("hub_post_comments")
    .select("*, author:profiles!hub_post_comments_author_id_fkey(full_name)")
    .in("post_id", postIds)
    .order("created_at", { ascending: true });
  if (error) console.error("[portal] hub_post_comments:", error.message);
  return (data ?? []).map((row: Record<string, unknown>) => ({
    id: String(row.id),
    post_id: String(row.post_id),
    author_id: String(row.author_id),
    author_name: (row.author as { full_name?: string })?.full_name,
    body: String(row.body),
    created_at: String(row.created_at),
  }));
}

export async function getUserHubReactions(userId: string, postIds: string[]): Promise<Set<string>> {
  if (!postIds.length) return new Set();
  if (isDemoMode) {
    return new Set(
      demoStore.hubReactions.filter((r) => r.user_id === userId && postIds.includes(r.post_id)).map((r) => r.post_id)
    );
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("hub_post_reactions")
    .select("post_id")
    .eq("user_id", userId)
    .in("post_id", postIds);
  return new Set((data ?? []).map((r) => String(r.post_id)));
}

export async function getHubActivityCounts(): Promise<Record<string, number>> {
  const posts = await getHubPosts();
  const counts: Record<string, number> = {};
  for (const p of posts) {
    counts[p.hub_id] = (counts[p.hub_id] ?? 0) + 1;
  }
  return counts;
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

export async function getUnreadNotificationCount(userId: string): Promise<number> {
  const [announcements, readIds, assignments, submissions] = await Promise.all([
    getAnnouncements(),
    getNotificationReads(userId),
    getAssignments(),
    getSubmissions(userId),
  ]);
  const unreadAnnouncements = announcements.filter((a: { id: string }) => !readIds.includes(String(a.id))).length;

  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;
  const dueSoon = assignments.filter((a) => {
    if (!a.due_at) return false;
    const due = new Date(a.due_at).getTime();
    if (due < now || due > now + weekMs) return false;
    const sub = submissions.find((s) => s.assignment_id === a.id);
    return !sub || sub.status === "draft";
  }).length;

  return unreadAnnouncements + dueSoon;
}

/** Day progress for the 31-day reading challenge (1-based, capped). */
export function getReadingChallengeProgress(startDate = COHORT_COPY.readingChallengeStart, totalDays = COHORT_COPY.readingChallengeDays) {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const elapsed = Math.floor((today.getTime() - start.getTime()) / (24 * 60 * 60 * 1000)) + 1;
  const day = Math.min(Math.max(elapsed, 0), totalDays);
  const pct = totalDays ? Math.round((day / totalDays) * 100) : 0;
  return { day, totalDays, pct };
}

export interface CohortPeer {
  id: string;
  full_name: string;
  sphere?: string;
  avatar_url?: string;
}

export async function getCohortPeers(): Promise<CohortPeer[]> {
  const profile = await getCurrentProfile();
  if (!profile) return [];
  if (isDemoMode) {
    return [...demoStore.profiles.values()]
      .filter((p) => p.role === "member" && p.id !== profile.id)
      .map((p) => ({ id: p.id, full_name: p.full_name, sphere: p.sphere, avatar_url: p.avatar_url }));
  }
  const cohortId = await getMemberCohortId(profile.id);
  if (!cohortId || !hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data: memberships } = await admin
    .from("memberships")
    .select("user_id")
    .eq("cohort_id", cohortId)
    .eq("status", "active");
  const userIds = (memberships ?? []).map((m) => String(m.user_id)).filter((id) => id !== profile.id);
  if (!userIds.length) return [];
  const { data: profiles } = await admin
    .from("profiles")
    .select("id, full_name, sphere, avatar_url")
    .in("id", userIds)
    .order("full_name");
  return (profiles ?? []).map((p) => ({
    id: String(p.id),
    full_name: String(p.full_name),
    sphere: p.sphere ? String(p.sphere) : undefined,
    avatar_url: p.avatar_url ? String(p.avatar_url) : undefined,
  }));
}

export interface PeerGroupWithMembers {
  id: string;
  name: string;
  reading_challenge?: string;
  leader_name?: string;
  members: Array<{ id: string; full_name: string }>;
}

export async function getPeerGroups(): Promise<PeerGroupWithMembers[]> {
  if (isDemoMode) {
    const members = [...demoStore.profiles.values()].filter((p) => p.role === "member").slice(0, 4);
    return [
      {
        id: "demo-group",
        name: "Peer Group Alpha",
        reading_challenge: "31-day reading challenge",
        leader_name: "ELT Facilitator",
        members: members.map((m) => ({ id: m.id, full_name: m.full_name })),
      },
    ];
  }
  const profile = await getCurrentProfile();
  if (!profile) return [];
  const cohortId = (await getMemberCohortId(profile.id)) ?? COHORT_ID;
  const client = hasAdminClient() ? createAdminClient() : await createClient();
  const { data: groups, error } = await client
    .from("peer_groups")
    .select("id, name, reading_challenge, leader_id")
    .eq("cohort_id", cohortId);
  if (error) {
    console.error("[portal] peer_groups:", error.message);
    return [];
  }
  if (!groups?.length) return [];

  const leaderIds = [...new Set(groups.map((g) => g.leader_id).filter(Boolean))] as string[];
  const leaderMap = new Map<string, string>();
  if (leaderIds.length) {
    const { data: leaders } = await client.from("profiles").select("id, full_name").in("id", leaderIds);
    for (const l of leaders ?? []) leaderMap.set(String(l.id), String(l.full_name));
  }

  const groupIds = groups.map((g) => String(g.id));
  const { data: memberRows } = await client
    .from("peer_group_members")
    .select("group_id, user_id")
    .in("group_id", groupIds);

  const userIds = [...new Set((memberRows ?? []).map((r) => String(r.user_id)))];
  const profileMap = new Map<string, string>();
  if (userIds.length) {
    const { data: profiles } = await client.from("profiles").select("id, full_name").in("id", userIds);
    for (const p of profiles ?? []) profileMap.set(String(p.id), String(p.full_name));
  }

  const membersByGroup = new Map<string, Array<{ id: string; full_name: string }>>();
  for (const row of memberRows ?? []) {
    const gid = String(row.group_id);
    const list = membersByGroup.get(gid) ?? [];
    list.push({
      id: String(row.user_id),
      full_name: profileMap.get(String(row.user_id)) ?? "Member",
    });
    membersByGroup.set(gid, list);
  }

  return groups.map((g) => ({
    id: String(g.id),
    name: String(g.name),
    reading_challenge: g.reading_challenge ? String(g.reading_challenge) : undefined,
    leader_name: g.leader_id ? leaderMap.get(String(g.leader_id)) : undefined,
    members: membersByGroup.get(String(g.id)) ?? [],
  }));
}

export interface ResourceItem {
  id: string;
  title: string;
  description?: string;
  pillar?: string;
  resource_type: string;
  url?: string;
  file_path?: string;
  session_id?: string;
  audience?: "public" | "members";
}

export async function getResources(): Promise<ResourceItem[]> {
  if (isDemoMode) {
    return [
      { id: "1", title: "Communication Pillar — Session 1 Recap", pillar: "Communication", resource_type: "Recap" },
      { id: "2", title: "Personal Brand Worksheet", pillar: "Branding", resource_type: "Worksheet" },
    ];
  }
  const cohort = await getActiveCohort();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("resources")
    .select("*")
    .eq("cohort_id", cohort.id)
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (!error && data?.length) {
    return data.map((r) => ({
      id: String(r.id),
      title: String(r.title),
      description: r.description ? String(r.description) : undefined,
      pillar: r.pillar ? String(r.pillar) : undefined,
      resource_type: String(r.resource_type),
      url: r.url ? String(r.url) : undefined,
      file_path: r.file_path ? String(r.file_path) : undefined,
      session_id: r.session_id ? String(r.session_id) : undefined,
      audience: r.audience === "public" ? "public" : "members",
    }));
  }
  const fallback = await scopedAdminRead<Record<string, unknown>>("resources", { column: "created_at", ascending: false });
  return fallback.map((r) => ({
    id: String(r.id),
    title: String(r.title),
    description: r.description ? String(r.description) : undefined,
    pillar: r.pillar ? String(r.pillar) : undefined,
    resource_type: String(r.resource_type ?? "Guide"),
    url: r.url ? String(r.url) : undefined,
    file_path: r.file_path ? String(r.file_path) : undefined,
    session_id: r.session_id ? String(r.session_id) : undefined,
    audience: r.audience === "public" ? "public" : "members",
  }));
}

export async function getMember360(memberId: string) {
  const [memberList, sessions, submissions, assessments, hubPosts, assignments] = await Promise.all([
    getMembers(),
    getSessions(),
    getSubmissions(memberId),
    getVoiceAssessments(memberId),
    hasAdminClient()
      ? createAdminClient().from("hub_posts").select("id").eq("author_id", memberId)
      : Promise.resolve({ data: [] }),
    getAssignments(),
  ]);
  const member = memberList.find((m) => m.id === memberId);
  if (!member) return null;

  const assignmentMap = new Map(assignments.map((a) => [a.id, a.title]));
  const submissionsWithTitles = submissions.map((s) => ({
    ...s,
    assignment_title: assignmentMap.get(s.assignment_id) ?? `Assignment ${s.assignment_id.slice(0, 8)}…`,
  }));

  const sessionIds = sessions.map((s) => s.id);
  let present = 0;
  if (isDemoMode) {
    demoStore.attendance.forEach((set) => {
      if (set.has(memberId)) present++;
    });
  } else if (hasAdminClient() && sessionIds.length) {
    const admin = createAdminClient();
    const { data } = await admin
      .from("attendance")
      .select("session_id")
      .eq("user_id", memberId)
      .eq("status", "present")
      .in("session_id", sessionIds);
    present = data?.length ?? 0;
  }
  const attendanceRate = sessionIds.length ? Math.round((present / sessionIds.length) * 100) : 0;

  return {
    member,
    attendanceRate,
    attendanceTier: attendanceTier(attendanceRate),
    present,
    totalSessions: sessionIds.length,
    submissions: submissionsWithTitles,
    assessments,
    hubPostCount: hubPosts.data?.length ?? 0,
  };
}

export async function getHubPostEngagement(postIds: string[]) {
  if (!postIds.length) return { comments: new Map<string, number>(), reactions: new Map<string, number>() };
  if (isDemoMode) {
    const commentCounts = new Map<string, number>();
    const reactionCounts = new Map<string, number>();
    for (const c of demoStore.hubComments) {
      if (!postIds.includes(c.post_id)) continue;
      commentCounts.set(c.post_id, (commentCounts.get(c.post_id) ?? 0) + 1);
    }
    for (const r of demoStore.hubReactions) {
      if (!postIds.includes(r.post_id)) continue;
      reactionCounts.set(r.post_id, (reactionCounts.get(r.post_id) ?? 0) + 1);
    }
    return { comments: commentCounts, reactions: reactionCounts };
  }
  const supabase = await createClient();
  const [{ data: comments }, { data: reactions }] = await Promise.all([
    supabase.from("hub_post_comments").select("post_id").in("post_id", postIds),
    supabase.from("hub_post_reactions").select("post_id").in("post_id", postIds),
  ]);
  const commentCounts = new Map<string, number>();
  const reactionCounts = new Map<string, number>();
  for (const c of comments ?? []) {
    const pid = String(c.post_id);
    commentCounts.set(pid, (commentCounts.get(pid) ?? 0) + 1);
  }
  for (const r of reactions ?? []) {
    const pid = String(r.post_id);
    reactionCounts.set(pid, (reactionCounts.get(pid) ?? 0) + 1);
  }
  return { comments: commentCounts, reactions: reactionCounts };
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

export interface ImpactTrendPoint {
  label: string;
  sessions: number;
}

export interface AtRiskMember {
  id: string;
  full_name: string;
  email: string;
  attendanceRate: number;
  tier: ReturnType<typeof attendanceTier>;
}

export async function getImpactTrends(): Promise<{ sessionTrend: ImpactTrendPoint[]; attendanceBuckets: Record<string, number> }> {
  if (isDemoMode) {
    return {
      sessionTrend: [{ label: "2026-Q1", sessions: demoStore.sessions.length }],
      attendanceBuckets: { exemplary: 2, satisfactory: 1, at_risk: 0, critical: 0 },
    };
  }
  if (!hasAdminClient()) return { sessionTrend: [], attendanceBuckets: {} };

  const admin = createAdminClient();
  const [{ data: sessionRows }, members, sessions] = await Promise.all([
    admin.from("sessions").select("starts_at").order("starts_at"),
    getMembers(),
    getSessions(),
  ]);

  const byMonth = new Map<string, number>();
  for (const s of sessionRows ?? []) {
    const d = new Date(String(s.starts_at));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    byMonth.set(key, (byMonth.get(key) ?? 0) + 1);
  }
  const sessionTrend = Array.from(byMonth.entries()).map(([label, count]) => ({ label, sessions: count }));

  const buckets: Record<string, number> = { exemplary: 0, satisfactory: 0, at_risk: 0, critical: 0 };
  const sessionIds = sessions.map((s) => s.id);
  for (const m of members) {
    let present = 0;
    if (sessionIds.length) {
      const { data } = await admin
        .from("attendance")
        .select("session_id")
        .eq("user_id", m.id)
        .eq("status", "present")
        .in("session_id", sessionIds);
      present = data?.length ?? 0;
    }
    const rate = sessionIds.length ? Math.round((present / sessionIds.length) * 100) : 0;
    buckets[attendanceTier(rate)]++;
  }

  return { sessionTrend, attendanceBuckets: buckets };
}

export async function getAtRiskMembers(): Promise<AtRiskMember[]> {
  const members = await getMembers();
  const sessions = await getSessions();
  const sessionIds = sessions.map((s) => s.id);
  if (!sessionIds.length) return [];

  const results: AtRiskMember[] = [];
  if (isDemoMode) {
    for (const m of members) {
      let present = 0;
      demoStore.attendance.forEach((set) => {
        if (set.has(m.id)) present++;
      });
      const rate = Math.round((present / sessionIds.length) * 100);
      const tier = attendanceTier(rate);
      if (tier === "at_risk" || tier === "critical") {
        results.push({ id: m.id, full_name: m.full_name, email: m.email, attendanceRate: rate, tier });
      }
    }
    return results.sort((a, b) => a.attendanceRate - b.attendanceRate);
  }

  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  for (const m of members) {
    const { data } = await admin
      .from("attendance")
      .select("session_id")
      .eq("user_id", m.id)
      .eq("status", "present")
      .in("session_id", sessionIds);
    const present = data?.length ?? 0;
    const rate = Math.round((present / sessionIds.length) * 100);
    const tier = attendanceTier(rate);
    if (tier === "at_risk" || tier === "critical") {
      results.push({ id: m.id, full_name: m.full_name, email: m.email, attendanceRate: rate, tier });
    }
  }
  return results.sort((a, b) => a.attendanceRate - b.attendanceRate);
}

export async function getAttendanceMatrix() {
  const [members, sessions] = await Promise.all([getMembers(), getSessions()]);
  if (isDemoMode) {
    return {
      members: members.map((m) => ({ id: m.id, name: m.full_name })),
      sessions: sessions.map((s) => ({ id: s.id, title: s.title, date: s.starts_at })),
      matrix: members.map((m) =>
        sessions.map((s) => (demoStore.attendance.get(s.id)?.has(m.id) ? "present" : "—"))
      ),
    };
  }
  if (!hasAdminClient()) return { members: [], sessions: [], matrix: [] };
  const admin = createAdminClient();
  const { data: rows } = await admin.from("attendance").select("session_id, user_id, status").eq("status", "present");
  const presentSet = new Set((rows ?? []).map((r) => `${r.user_id}:${r.session_id}`));
  return {
    members: members.map((m) => ({ id: m.id, name: m.full_name })),
    sessions: sessions.map((s) => ({ id: s.id, title: s.title, date: s.starts_at })),
    matrix: members.map((m) => sessions.map((s) => (presentSet.has(`${m.id}:${s.id}`) ? "present" : "—"))),
  };
}

export { COHORT_ID };

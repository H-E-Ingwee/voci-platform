import type {
  Application,
  Assignment,
  Cohort,
  Hub,
  HubComment,
  HubPost,
  PartnerInquiry,
  Profile,
  Session,
  Submission,
  VoiceAssessment,
} from "./types";
import { scoreToVoiceLevel } from "./types";
import { generateRef } from "./utils";
import { GALLERY_ITEMS, type GalleryItem } from "./content/gallery-data";
import { PARTNERS, type PartnerRecord } from "./content/partner-data";

const COHORT_ID = "b0000000-0000-4000-8000-000000000001";

function uid() {
  return crypto.randomUUID();
}

const founderId = "f0000000-0000-4000-8000-000000000001";
const memberId = "m0000000-0000-4000-8000-000000000001";

export const demoStore = {
  profiles: new Map<string, Profile>([
    [
      founderId,
      {
        id: founderId,
        email: "founder@voci.demo",
        full_name: "Brian H. E. Ingwee",
        role: "founder",
        sphere: "Education",
      },
    ],
    [
      memberId,
      {
        id: memberId,
        email: "member@voci.demo",
        full_name: "Demo Member",
        role: "member",
        sphere: "Communication",
      },
    ],
  ]),
  sessions: [
    { id: "s0", cohort_id: COHORT_ID, title: "Foundation & Orientation", pillar: "Foundation", session_type: "primary" as const, starts_at: "2026-01-10T13:30:00+03:00" },
    { id: "s1", cohort_id: COHORT_ID, title: "Identity, Purpose & Personal Vision", pillar: "Communication", session_type: "primary" as const, starts_at: "2026-01-15T13:30:00+03:00", meet_url: "https://meet.google.com/demo-voci-1" },
    { id: "s2", cohort_id: COHORT_ID, title: "The Power of Words & Precision", pillar: "Communication", session_type: "primary" as const, starts_at: "2026-01-17T13:30:00+03:00", meet_url: "https://meet.google.com/demo-voci-2" },
    { id: "s3", cohort_id: COHORT_ID, title: "Active Listening & The Feedback Loop", pillar: "Communication", session_type: "primary" as const, starts_at: "2026-01-22T13:30:00+03:00" },
    { id: "s4", cohort_id: COHORT_ID, title: "Career, Calling & Spaces of Influence", pillar: "Leadership", session_type: "primary" as const, starts_at: "2026-01-24T13:30:00+03:00" },
    { id: "s5", cohort_id: COHORT_ID, title: "Structuring a Powerful Speech", pillar: "Communication", session_type: "primary" as const, starts_at: "2026-01-30T13:30:00+03:00" },
    { id: "s6", cohort_id: COHORT_ID, title: "Vocal Dynamics & Body Language", pillar: "Communication", session_type: "primary" as const, starts_at: "2026-02-05T13:30:00+03:00" },
  ] as Session[],
  applications: [] as Application[],
  assignments: [
    {
      id: "a1",
      cohort_id: COHORT_ID,
      session_id: "s2",
      title: "Voice presentation — Power of Words",
      description: "Record a short voice presentation and submit via portal.",
      due_at: "2026-01-24T23:59:00+03:00",
    },
  ] as Assignment[],
  submissions: [] as Submission[],
  hubs: [
    { id: "h1", slug: "business", name: "Business & Entrepreneurship", icon: "💼", description: "Marketplace leadership" },
    { id: "h2", slug: "creative", name: "Creative & Innovation", icon: "🎨", description: "Creative communication" },
    { id: "h3", slug: "advocacy", name: "Community Advocacy", icon: "🌍", description: "Community impact" },
    { id: "h4", slug: "governance", name: "Governance & Policy", icon: "🏛️", description: "Policy and governance" },
  ] as Hub[],
  hubPosts: [] as HubPost[],
  hubComments: [] as HubComment[],
  hubReactions: [] as Array<{ post_id: string; user_id: string; reaction: string }>,
  partnerInquiries: [] as PartnerInquiry[],
  voiceAssessments: [
    {
      id: "va1",
      user_id: memberId,
      cohort_id: COHORT_ID,
      assessor_id: founderId,
      session_attendance: 4,
      assignment_completion: 3,
      self_awareness: 4,
      communication_confidence: 3,
      personal_brand: 3,
      peer_engagement: 4,
      leadership_initiative: 3,
      community_impact: 2,
      total_score: 26,
      voice_level: 3,
      narrative: "Strong engagement in sessions with growing confidence in communication.",
      next_steps: "Focus on personal branding and community impact projects.",
      next_assessment_date: "2026-03-15",
      created_at: "2026-02-01T00:00:00Z",
    },
  ] as VoiceAssessment[],
  galleryItems: [...GALLERY_ITEMS] as GalleryItem[],
  partners: [...PARTNERS] as PartnerRecord[],
  attendance: new Map<string, Set<string>>(),
  announcements: [
    {
      id: "ann1",
      cohort_id: COHORT_ID,
      title: "Peer Mentorship Groups Launch",
      body: "Join your peer group this week. Reading challenge: The Assignment — one chapter per day.",
      published_at: new Date().toISOString(),
    },
  ],
  cohort: {
    id: COHORT_ID,
    name: "Cohort 1 — Foundation Phase",
    slug: "mut-cohort-1",
    start_date: "2026-01-15",
    end_date: "2026-03-28",
    is_active: true,
  } as Cohort,
};

export function getDemoSession() {
  return globalThis as unknown as { __voci_demo_user?: string };
}

export function setDemoUser(id: string | null) {
  const g = getDemoSession();
  g.__voci_demo_user = id ?? undefined;
}

export function getDemoUser(): Profile | null {
  const g = getDemoSession();
  const id = g.__voci_demo_user;
  if (!id) return null;
  return demoStore.profiles.get(id) ?? null;
}

export function demoLogin(email: string, password: string): Profile | null {
  if (password !== "voci-demo-2026") return null;
  for (const p of demoStore.profiles.values()) {
    if (p.email === email) {
      setDemoUser(p.id);
      return p;
    }
  }
  return null;
}

export function createApplication(data: Omit<Application, "id" | "ref_code" | "status" | "created_at">) {
  const app: Application = {
    ...data,
    id: uid(),
    ref_code: generateRef("VOCI/MEM/APP"),
    status: "pending",
    created_at: new Date().toISOString(),
  };
  demoStore.applications.unshift(app);
  return app;
}

export function createPartnerInquiry(data: Omit<PartnerInquiry, "id" | "status" | "created_at">) {
  const row: PartnerInquiry = {
    ...data,
    id: uid(),
    status: "new",
    created_at: new Date().toISOString(),
  };
  demoStore.partnerInquiries.unshift(row);
  return row;
}

export function createVoiceAssessment(
  input: Omit<VoiceAssessment, "id" | "total_score" | "voice_level" | "created_at">
) {
  const scores = [
    input.session_attendance,
    input.assignment_completion,
    input.self_awareness,
    input.communication_confidence,
    input.personal_brand,
    input.peer_engagement,
    input.leadership_initiative,
    input.community_impact,
  ];
  const total = scores.reduce((a, b) => a + b, 0);
  const row: VoiceAssessment = {
    ...input,
    id: uid(),
    total_score: total,
    voice_level: scoreToVoiceLevel(total),
    created_at: new Date().toISOString(),
  };
  demoStore.voiceAssessments.unshift(row);
  return row;
}

export function upsertGalleryItem(item: GalleryItem) {
  const idx = demoStore.galleryItems.findIndex((g) => g.id === item.id);
  if (idx >= 0) demoStore.galleryItems[idx] = item;
  else demoStore.galleryItems.unshift(item);
  return item;
}

export function deleteGalleryItem(id: string) {
  demoStore.galleryItems = demoStore.galleryItems.filter((g) => g.id !== id);
}

export function upsertPartner(item: PartnerRecord) {
  const idx = demoStore.partners.findIndex((p) => p.id === item.id);
  if (idx >= 0) demoStore.partners[idx] = item;
  else demoStore.partners.unshift({ ...item, id: item.id || uid() });
  return item;
}

export function deletePartner(id: string) {
  demoStore.partners = demoStore.partners.filter((p) => p.id !== id);
}

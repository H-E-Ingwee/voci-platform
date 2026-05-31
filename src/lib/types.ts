export type UserRole =
  | "founder"
  | "elt"
  | "cohort_coordinator"
  | "hub_leader"
  | "peer_leader"
  | "member";

export type ApplicationStatus = "pending" | "approved" | "declined" | "waitlisted";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  sphere?: string;
  avatar_url?: string;
}

export interface Cohort {
  id: string;
  name: string;
  slug: string;
  chapter_id?: string;
  start_date?: string;
  end_date?: string;
  is_active: boolean;
}

export interface Application {
  id: string;
  ref_code: string;
  cohort_id?: string;
  full_name: string;
  email: string;
  phone: string;
  date_of_birth?: string;
  year_of_study?: string;
  course?: string;
  student_id?: string;
  gender?: string;
  background?: string;
  why_voci?: string;
  skill_goal?: string;
  sphere?: string;
  commitment_accepted: boolean;
  status: ApplicationStatus;
  reviewed_at?: string;
  review_notes?: string;
  created_at: string;
}

export interface Session {
  id: string;
  cohort_id: string;
  title: string;
  description?: string;
  pillar?: string;
  session_type: "primary" | "recap" | "event" | "hub";
  starts_at: string;
  ends_at?: string;
  meet_url?: string;
  content_capture_owner?: string;
}

export interface Assignment {
  id: string;
  cohort_id: string;
  session_id?: string;
  title: string;
  description?: string;
  due_at?: string;
}

export interface Submission {
  id: string;
  assignment_id: string;
  user_id: string;
  status: "draft" | "submitted" | "graded" | "returned";
  content_text?: string;
  file_url?: string;
  grade?: number;
  feedback?: string;
  submitted_at?: string;
  graded_at?: string;
}

export interface VoiceAssessment {
  id: string;
  user_id: string;
  cohort_id: string;
  assessor_id: string;
  session_attendance: number;
  assignment_completion: number;
  self_awareness: number;
  communication_confidence: number;
  personal_brand: number;
  peer_engagement: number;
  leadership_initiative: number;
  community_impact: number;
  total_score: number;
  voice_level: number;
  narrative?: string;
  next_steps?: string;
  next_assessment_date?: string;
  created_at: string;
}

export interface Hub {
  id: string;
  slug: string;
  name: string;
  icon?: string;
  description?: string;
}

export interface HubPost {
  id: string;
  hub_id: string;
  author_id: string;
  author_name?: string;
  title?: string;
  body: string;
  image_url?: string;
  created_at: string;
  pinned?: boolean;
  status?: "active" | "hidden" | "flagged";
}

export interface HubComment {
  id: string;
  post_id: string;
  author_id: string;
  author_name?: string;
  body: string;
  created_at: string;
}

export interface PartnerInquiry {
  id: string;
  org_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  org_type: string;
  geography?: string;
  intent: string;
  message?: string;
  status: string;
  created_at: string;
}

export const VOICE_LEVEL_NAMES: Record<number, string> = {
  1: "The Seed",
  2: "The Sprout",
  3: "The Grower",
  4: "The Voice",
  5: "The Catalyst",
};

export const SPHERES = [
  "Government",
  "Economics",
  "Science & Technology",
  "Church",
  "Family",
  "Education",
  "Communication",
  "Arts & Entertainment",
] as const;

export const STAFF_ROLES: UserRole[] = ["founder", "elt", "cohort_coordinator"];

export function isStaff(role: UserRole): boolean {
  return STAFF_ROLES.includes(role);
}

export function scoreToVoiceLevel(total: number): number {
  if (total >= 36) return 5;
  if (total >= 29) return 4;
  if (total >= 22) return 3;
  if (total >= 15) return 2;
  return 1;
}

export function attendanceTier(rate: number): "exemplary" | "satisfactory" | "at_risk" | "critical" {
  if (rate >= 90) return "exemplary";
  if (rate >= 70) return "satisfactory";
  if (rate >= 50) return "at_risk";
  return "critical";
}

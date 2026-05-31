import { isDemoMode } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";

export interface TestimonialRecord {
  id: string;
  quote: string;
  author: string;
  role: string | null;
  impact: string | null;
  avatar_url: string | null;
  published: boolean;
  sort_order: number;
}

const DEMO_TESTIMONIALS: TestimonialRecord[] = [
  {
    id: "t1",
    quote: "VOCI gave me the confidence to speak in front of my peers and lead with purpose.",
    author: "Cohort 1 Member",
    role: "MUT Student",
    impact: "From shy participant to session facilitator",
    avatar_url: null,
    published: true,
    sort_order: 1,
  },
  {
    id: "t2",
    quote: "The communication training changed how I present myself — in class and in my community.",
    author: "Emerging Leader",
    role: "Peer Group Alpha",
    impact: "Completed 31-day reading challenge",
    avatar_url: null,
    published: true,
    sort_order: 2,
  },
  {
    id: "t3",
    quote: "Personal branding sessions helped me clarify my sphere of influence and build authentically.",
    author: "Hub Member",
    role: "Creative & Innovation Hub",
    impact: "Launched personal brand project",
    avatar_url: null,
    published: true,
    sort_order: 3,
  },
];

export async function getPublishedTestimonials(): Promise<TestimonialRecord[]> {
  if (isDemoMode) return DEMO_TESTIMONIALS.filter((t) => t.published);
  const supabase = await createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .eq("published", true)
    .order("sort_order");
  return (data as TestimonialRecord[]) ?? DEMO_TESTIMONIALS;
}

export async function getAdminTestimonials(): Promise<TestimonialRecord[]> {
  if (isDemoMode) return DEMO_TESTIMONIALS;
  if (!hasAdminClient()) return DEMO_TESTIMONIALS;
  const admin = createAdminClient();
  const { data } = await admin.from("testimonials").select("*").order("sort_order");
  return (data as TestimonialRecord[]) ?? [];
}

export async function saveTestimonialRecord(item: TestimonialRecord) {
  if (isDemoMode) return { success: true as const };
  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const row = { ...item, id: item.id || undefined };
  const { error } = item.id
    ? await admin.from("testimonials").update(row).eq("id", item.id)
    : await admin.from("testimonials").insert(row);
  if (error) return { error: error.message };
  return { success: true as const };
}

export async function removeTestimonialRecord(id: string) {
  if (isDemoMode) return { success: true as const };
  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { error } = await admin.from("testimonials").delete().eq("id", id);
  if (error) return { error: error.message };
  return { success: true as const };
}

import { isDemoMode } from "@/lib/config";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import type { ResourceItem } from "@/lib/data/portal";

export async function getPublicResources(): Promise<ResourceItem[]> {
  if (isDemoMode) {
    return [
      {
        id: "pub-1",
        title: "Personal Vision Worksheet",
        resource_type: "Worksheet",
        pillar: "Foundation",
        url: "#",
        audience: "public" as const,
      },
      {
        id: "pub-2",
        title: "VOCI Policy Framework (excerpt)",
        resource_type: "Policy",
        pillar: "Foundation",
        audience: "public" as const,
      },
      {
        id: "pub-3",
        title: "Communication Pillar Overview",
        resource_type: "Guide",
        pillar: "Communication",
        description: "Overview of the Effective Communication curriculum pillar.",
        audience: "public" as const,
      },
    ];
  }
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("resources")
    .select("*")
    .eq("published", true)
    .eq("audience", "public")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[public] resources:", error.message);
    return [];
  }
  return (data ?? []).map((r) => ({
    id: String(r.id),
    title: String(r.title),
    description: r.description ? String(r.description) : undefined,
    pillar: r.pillar ? String(r.pillar) : undefined,
    resource_type: String(r.resource_type),
    url: r.url ? String(r.url) : undefined,
    file_path: r.file_path ? String(r.file_path) : undefined,
  }));
}

export async function getMemberResourcesPreview(): Promise<ResourceItem[]> {
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data } = await admin
    .from("resources")
    .select("id, title, resource_type, pillar")
    .eq("published", true)
    .eq("audience", "members")
    .limit(4);
  return (data ?? []).map((r) => ({
    id: String(r.id),
    title: String(r.title),
    resource_type: String(r.resource_type),
    pillar: r.pillar ? String(r.pillar) : undefined,
  }));
}

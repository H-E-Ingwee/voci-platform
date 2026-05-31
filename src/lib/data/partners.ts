import { isDemoMode } from "@/lib/config";
import { demoStore, upsertPartner, deletePartner } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import type { PartnerRecord } from "@/lib/content/partner-data";
import { PARTNERS } from "@/lib/content/partner-data";

function demoPartners(): PartnerRecord[] {
  return demoStore.partners.length > 0 ? demoStore.partners : PARTNERS;
}

export async function getPublishedPartners(): Promise<PartnerRecord[]> {
  if (isDemoMode) {
    return demoPartners().filter((p) => p.published).sort((a, b) => a.sort_order - b.sort_order);
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("partners")
    .select("*")
    .eq("published", true)
    .order("sort_order");
  return (data as PartnerRecord[]) ?? [];
}

export async function getAdminPartners(): Promise<PartnerRecord[]> {
  if (isDemoMode) return demoPartners().sort((a, b) => a.sort_order - b.sort_order);
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data } = await admin.from("partners").select("*").order("sort_order");
  return (data as PartnerRecord[]) ?? [];
}

export async function savePartnerRecord(item: PartnerRecord) {
  if (isDemoMode) {
    upsertPartner(item);
    return { success: true as const };
  }
  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const row = {
    id: item.id || undefined,
    name: item.name,
    category: item.category,
    logo_url: item.logo_url,
    website_url: item.website_url,
    status: item.status,
    sort_order: item.sort_order,
    published: item.published,
  };
  const { error } = item.id
    ? await admin.from("partners").update(row).eq("id", item.id)
    : await admin.from("partners").insert(row);
  if (error) return { error: error.message };
  return { success: true as const };
}

export async function removePartnerRecord(id: string) {
  if (isDemoMode) {
    deletePartner(id);
    return { success: true as const };
  }
  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { error } = await admin.from("partners").delete().eq("id", id);
  if (error) return { error: error.message };
  return { success: true as const };
}

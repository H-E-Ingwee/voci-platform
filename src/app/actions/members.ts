"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff, type UserRole } from "@/lib/types";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { logAudit } from "@/lib/data/audit";

export async function updateMemberRoleAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const userId = String(formData.get("user_id"));
  const role = String(formData.get("role")) as UserRole;

  if (isDemoMode) {
    const p = demoStore.profiles.get(userId);
    if (p) p.role = role;
    revalidatePath("/admin/members");
    return { success: true };
  }

  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { error } = await admin.from("profiles").update({ role }).eq("id", userId);
  if (error) return { error: error.message };
  await logAudit(profile.id, "update_role", "profile", userId, { role });
  revalidatePath("/admin/members");
  return { success: true };
}

export async function inviteMemberAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const email = String(formData.get("email"));
  const fullName = String(formData.get("full_name"));
  const cohortId = String(formData.get("cohort_id"));

  if (isDemoMode) {
    const id = crypto.randomUUID();
    demoStore.profiles.set(id, { id, email, full_name: fullName, role: "member" });
    revalidatePath("/admin/members");
    return { success: true };
  }

  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.inviteUserByEmail(email, {
    data: { full_name: fullName, role: "member" },
  });
  if (error) return { error: error.message };

  const userId = data.user.id;
  await admin.from("profiles").upsert({ id: userId, email, full_name: fullName, role: "member" });
  if (cohortId) {
    await admin.from("memberships").upsert({ user_id: userId, cohort_id: cohortId, status: "active" });
  }
  await logAudit(profile.id, "invite", "profile", userId, { email });
  revalidatePath("/admin/members");
  return { success: true };
}

export async function createMemberAccountAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const email = String(formData.get("email")).trim().toLowerCase();
  const fullName = String(formData.get("full_name")).trim();
  const password = String(formData.get("password"));
  const cohortId = String(formData.get("cohort_id"));

  if (!email || !fullName || password.length < 8) {
    return { error: "Full name, email, and a password of at least 8 characters are required." };
  }

  if (isDemoMode) {
    const id = crypto.randomUUID();
    demoStore.profiles.set(id, { id, email, full_name: fullName, role: "member" });
    revalidatePath("/admin/members");
    return { success: true };
  }

  if (!hasAdminClient()) return { error: "Supabase admin is not configured." };
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName, role: "member" },
  });
  if (error) return { error: error.message };

  const userId = data.user.id;
  await admin.from("profiles").upsert({
    id: userId,
    email,
    full_name: fullName,
    role: "member",
  });
  if (cohortId) {
    await admin.from("memberships").upsert({ user_id: userId, cohort_id: cohortId, status: "active" });
  }
  await logAudit(profile.id, "create_member", "profile", userId, { email });
  revalidatePath("/admin/members");
  return { success: true };
}

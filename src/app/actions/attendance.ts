"use server";

import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";

export async function checkInSessionAction(sessionId: string) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  if (isDemoMode) {
    if (!demoStore.attendance.has(sessionId)) {
      demoStore.attendance.set(sessionId, new Set());
    }
    demoStore.attendance.get(sessionId)!.add(profile.id);
    return { success: true };
  }
  return { error: "Configure Supabase." };
}

export async function markAttendanceAction(formData: FormData) {
  const sessionId = String(formData.get("session_id"));
  const userId = String(formData.get("user_id"));
  const status = String(formData.get("status"));

  if (isDemoMode) {
    if (!demoStore.attendance.has(sessionId)) {
      demoStore.attendance.set(sessionId, new Set());
    }
    if (status === "present") {
      demoStore.attendance.get(sessionId)!.add(userId);
    } else {
      demoStore.attendance.get(sessionId)!.delete(userId);
    }
    return { success: true };
  }
  return { error: "Configure Supabase." };
}

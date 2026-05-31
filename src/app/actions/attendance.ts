"use server";

import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/server";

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

  const supabase = await createClient();
  const { error } = await supabase.from("attendance").upsert({
    session_id: sessionId,
    user_id: profile.id,
    status: "present",
    marked_by: profile.id,
  });
  if (error) return { error: error.message };
  return { success: true };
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

  const supabase = await createClient();
  if (status === "present") {
    const { error } = await supabase.from("attendance").upsert({
      session_id: sessionId,
      user_id: userId,
      status: "present",
    });
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase
      .from("attendance")
      .delete()
      .eq("session_id", sessionId)
      .eq("user_id", userId);
    if (error) return { error: error.message };
  }
  return { success: true };
}

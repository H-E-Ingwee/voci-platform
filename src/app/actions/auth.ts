"use server";

import { redirect } from "next/navigation";
import { signInDemo } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";
import { isStaff, type UserRole } from "@/lib/types";

function loginErrorMessage(message: string): string {
  if (message.toLowerCase().includes("email not confirmed")) {
    return "Your email is not confirmed yet. Check your inbox for the confirmation link, or ask an admin to activate your account.";
  }
  if (message.toLowerCase().includes("invalid login credentials")) {
    return "Invalid email or password.";
  }
  return message;
}

function resolveRedirect(role: UserRole, next: string): string {
  if (isStaff(role) && !next.startsWith("/portal")) {
    return next.startsWith("/admin") ? next : "/admin";
  }
  return next || "/portal";
}

export async function loginAction(formData: FormData): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/portal");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  if (isDemoMode) {
    const profile = await signInDemo(email, password);
    if (!profile) {
      return { error: "Invalid email or password." };
    }
    redirect(resolveRedirect(profile.role, next));
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: loginErrorMessage(error.message) };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Sign in failed. Please try again." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const role = (profile?.role ?? "member") as UserRole;
  redirect(resolveRedirect(role, next));
}

export async function logoutAction() {
  const { signOut } = await import("@/lib/auth");
  await signOut();
  redirect("/login");
}

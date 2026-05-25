import { cookies } from "next/headers";
import { isDemoMode } from "./config";
import { demoLogin, getDemoUser, setDemoUser } from "./demo-store";
import type { Profile } from "./types";
import { createClient } from "./supabase/server";

const DEMO_COOKIE = "voci_demo_user";

export async function getCurrentProfile(): Promise<Profile | null> {
  if (isDemoMode) {
    const cookieStore = await cookies();
    const id = cookieStore.get(DEMO_COOKIE)?.value;
    if (id) {
      const { demoStore } = await import("./demo-store");
      return demoStore.profiles.get(id) ?? null;
    }
    return getDemoUser();
  }

  const { supabaseConfigured } = await import("./config");
  if (!supabaseConfigured) return null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  return data as Profile | null;
}

export async function signInDemo(email: string, password: string): Promise<Profile | null> {
  const profile = demoLogin(email, password);
  if (!profile) return null;
  const cookieStore = await cookies();
  cookieStore.set(DEMO_COOKIE, profile.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
  setDemoUser(profile.id);
  return profile;
}

export async function signOut() {
  if (isDemoMode) {
    const cookieStore = await cookies();
    cookieStore.delete(DEMO_COOKIE);
    setDemoUser(null);
    return;
  }
  const supabase = await createClient();
  await supabase.auth.signOut();
}

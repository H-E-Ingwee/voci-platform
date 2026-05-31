import { NextResponse } from "next/server";
import { signInDemo } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";
import { isStaff, type UserRole } from "@/lib/types";

export async function POST(request: Request) {
  const { email, password, next } = await request.json();

  if (isDemoMode) {
    const profile = await signInDemo(email, password);
    if (!profile) {
      return NextResponse.json({ error: "Invalid credentials" });
    }
    const redirect =
      isStaff(profile.role) && !String(next).startsWith("/portal")
        ? "/admin"
        : next || "/portal";
    return NextResponse.json({ redirect });
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return NextResponse.json({ error: error.message });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in failed" });
  }

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  const role = (profile?.role ?? "member") as UserRole;
  const redirect =
    isStaff(role) && !String(next).startsWith("/portal")
      ? next?.startsWith("/admin")
        ? next
        : "/admin"
      : next || "/portal";

  return NextResponse.json({ redirect });
}

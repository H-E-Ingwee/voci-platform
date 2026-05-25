import { NextResponse } from "next/server";
import { signInDemo } from "@/lib/auth";
import { isStaff } from "@/lib/types";

export async function POST(request: Request) {
  const { email, password, next } = await request.json();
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

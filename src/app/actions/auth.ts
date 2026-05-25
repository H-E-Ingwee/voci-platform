"use server";

import { redirect } from "next/navigation";
import { signInDemo, signOut } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/portal");

  const profile = await signInDemo(email, password);
  if (!profile) {
    return { error: "Invalid credentials" };
  }

  if (profile.role === "founder" || profile.role === "elt" || profile.role === "cohort_coordinator") {
    redirect(next.startsWith("/admin") ? next : "/admin");
  }
  redirect(next.startsWith("/portal") ? next : "/portal");
}

export async function logoutAction() {
  await signOut();
  redirect("/");
}

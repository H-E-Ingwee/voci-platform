import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff } from "@/lib/types";
import { AdminShell } from "@/components/admin/admin-shell";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) redirect("/login?next=/admin");

  return <AdminShell>{children}</AdminShell>;
}

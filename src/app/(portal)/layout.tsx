import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { PortalShell } from "@/components/portal/portal-shell";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login?next=/portal");

  return (
    <PortalShell profile={profile} cohortName={demoStore.cohort.name}>
      {children}
    </PortalShell>
  );
}

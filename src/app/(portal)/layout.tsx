import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";
import { getActiveCohort } from "@/lib/data/portal";
import { PortalShell } from "@/components/portal/portal-shell";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login?next=/portal");

  const cohort = await getActiveCohort();

  return (
    <PortalShell profile={profile} cohortName={cohort.name}>
      {children}
    </PortalShell>
  );
}

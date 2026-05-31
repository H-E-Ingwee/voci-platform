import { getCurrentProfile } from "@/lib/auth";
import { getActiveCohort } from "@/lib/data/portal";
import { PageHeader } from "@/components/ui/page-header";
import { ProfileForm } from "@/components/portal/profile-form";

export default async function ProfilePage() {
  const profile = await getCurrentProfile();
  const cohort = await getActiveCohort();

  return (
    <div>
      <PageHeader title="Profile" description="Manage your account and cohort membership." />
      <ProfileForm profile={profile!} cohortName={cohort.name} />
    </div>
  );
}

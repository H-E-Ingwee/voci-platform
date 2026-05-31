import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { PageHeader } from "@/components/ui/page-header";
import { ProfileForm } from "@/components/portal/profile-form";

export default async function ProfilePage() {
  const profile = await getCurrentProfile();

  return (
    <div>
      <PageHeader title="Profile" description="Manage your account and cohort membership." />
      <ProfileForm profile={profile!} cohortName={demoStore.cohort.name} />
    </div>
  );
}

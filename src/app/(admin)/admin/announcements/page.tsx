import { getAnnouncements, getActiveCohort } from "@/lib/data/portal";
import { AdminAnnouncementsClient } from "@/components/admin/admin-announcements-client";

export default async function AdminAnnouncementsPage() {
  const [announcements, cohort] = await Promise.all([getAnnouncements(), getActiveCohort()]);
  return <AdminAnnouncementsClient announcements={announcements} cohortId={cohort.id} />;
}

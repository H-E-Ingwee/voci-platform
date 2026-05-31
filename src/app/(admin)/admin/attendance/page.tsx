import { getAttendanceStats } from "@/lib/data/portal";
import { AdminAttendanceClient } from "@/components/admin/admin-attendance-client";

export default async function AdminAttendancePage() {
  const memberStats = await getAttendanceStats();
  return <AdminAttendanceClient memberStats={memberStats} />;
}

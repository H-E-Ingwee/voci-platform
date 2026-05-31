import { getAttendanceMatrix } from "@/lib/data/portal";
import { SITE } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export default async function AttendancePrintPage() {
  const { members, sessions, matrix } = await getAttendanceMatrix();

  return (
    <div className="bg-white text-[var(--voci-navy)] print:p-8">
      <style>{`@media print { nav, header { display: none !important; } table { font-size: 10px; } }`}</style>
      <h1 className="font-display text-2xl font-bold">{SITE.fullName} — Attendance Report</h1>
      <p className="text-sm opacity-70">Generated {new Date().toLocaleDateString("en-KE")}</p>

      {members.length === 0 || sessions.length === 0 ? (
        <p className="mt-8 text-sm">No attendance data available.</p>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="border p-2 text-left">Member</th>
                {sessions.map((s) => (
                  <th key={s.id} className="border p-2 text-left">
                    {s.title}
                    <br />
                    <span className="text-xs font-normal opacity-70">{formatDate(s.date)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {members.map((m, rowIdx) => (
                <tr key={m.id}>
                  <td className="border p-2 font-medium">{m.name}</td>
                  {matrix[rowIdx]?.map((cell, colIdx) => (
                    <td key={`${m.id}-${sessions[colIdx]?.id}`} className="border p-2 text-center">
                      {cell === "present" ? "✓" : "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

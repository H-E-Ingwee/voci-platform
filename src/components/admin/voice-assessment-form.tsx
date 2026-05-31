"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createVoiceAssessmentAction } from "@/app/actions/voice-levels";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { showToast } from "@/components/ui/toast";

const CRITERIA = [
  { key: "session_attendance", label: "Session Attendance" },
  { key: "assignment_completion", label: "Assignment Completion" },
  { key: "self_awareness", label: "Self-Awareness" },
  { key: "communication_confidence", label: "Communication Confidence" },
  { key: "personal_brand", label: "Personal Brand" },
  { key: "peer_engagement", label: "Peer Engagement" },
  { key: "leadership_initiative", label: "Leadership Initiative" },
  { key: "community_impact", label: "Community Impact" },
] as const;

export function VoiceAssessmentForm({ members }: { members: { id: string; name: string }[] }) {
  const [pending, start] = useTransition();
  const [result, setResult] = useState("");
  const router = useRouter();

  return (
    <form
      className="mt-6 space-y-4 rounded-[1.75rem] border border-[var(--voci-navy)]/10 bg-[var(--voci-light-blue)] p-6 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const res = await createVoiceAssessmentAction(new FormData(e.currentTarget));
          if (res.success) {
            setResult(`Saved — Level ${res.level} (${res.total}/40)`);
            showToast("Assessment saved", "success");
            router.refresh();
          } else {
            setResult(res.error ?? "Error");
            showToast(res.error ?? "Error", "error");
          }
        });
      }}
    >
      <div>
        <label className="text-sm">Member</label>
        <select name="user_id" required className="mt-1 w-full rounded-lg bg-white px-4 py-2 text-[var(--voci-navy)]">
          <option value="">Select member</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {CRITERIA.map((c) => (
          <div key={c.key}>
            <label className="text-sm">{c.label} (1–5)</label>
            <Input
              name={c.key}
              type="number"
              min={1}
              max={5}
              required
              className="mt-1 bg-white text-[var(--voci-navy)]"
            />
          </div>
        ))}
      </div>
      <Textarea name="narrative" placeholder="Assessor narrative (2–3 sentences)" rows={2} className="bg-white text-[var(--voci-navy)]" />
      <Textarea name="next_steps" placeholder="Recommended next steps" rows={2} className="bg-white text-[var(--voci-navy)]" />
      <Input name="next_assessment_date" type="date" className="bg-white text-[var(--voci-navy)] w-fit" />
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save assessment"}</Button>
      {result && <p className="text-sm text-[var(--voci-gold)]">{result}</p>}
    </form>
  );
}

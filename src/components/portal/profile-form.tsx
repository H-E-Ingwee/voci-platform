"use client";

import { useTransition } from "react";
import { updateProfileAction } from "@/app/actions/profile";
import { FormCard } from "@/components/ui/form-card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { showToast } from "@/components/ui/toast";
import { SPHERES } from "@/lib/types";
import type { Profile } from "@/lib/types";

export function ProfileForm({ profile, cohortName }: { profile: Profile; cohortName: string }) {
  const [pending, start] = useTransition();

  return (
    <FormCard title="Your details">
      <form
        className="space-y-4"
        encType="multipart/form-data"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          start(async () => {
            const res = await updateProfileAction(fd);
            if (res.success) showToast("Profile updated", "success");
            else showToast(res.error ?? "Error", "error");
          });
        }}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--voci-blue)] text-2xl font-bold text-white overflow-hidden">
            {profile.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatar_url} alt="" className="h-full w-full object-cover" />
            ) : (
              profile.full_name.charAt(0)
            )}
          </div>
          <div>
            <p className="font-display text-xl font-bold">{profile.full_name}</p>
            <Badge variant="blue">{profile.role}</Badge>
          </div>
        </div>
        <FormField label="Avatar">
          <Input name="avatar" type="file" accept="image/*" />
        </FormField>
        <FormField label="Email">
          <Input value={profile.email} disabled />
        </FormField>
        <FormField label="Phone">
          <Input name="phone" defaultValue={profile.phone ?? ""} placeholder="+254..." />
        </FormField>
        <FormField label="Sphere of influence">
          <Select name="sphere" defaultValue={profile.sphere ?? ""}>
            <option value="">Select sphere</option>
            {SPHERES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </Select>
        </FormField>
        <div className="rounded-xl bg-[var(--voci-light-blue)] p-4">
          <p className="text-sm font-semibold">Cohort membership</p>
          <p className="mt-1 text-sm text-[var(--voci-muted)]">{cohortName}</p>
        </div>
        <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save changes"}</Button>
      </form>
    </FormCard>
  );
}

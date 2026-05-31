"use client";

import { useState, useTransition } from "react";
import { saveTestimonialAction, deleteTestimonialAction } from "@/app/actions/testimonials";
import { PageHeader } from "@/components/ui/page-header";
import { FormCard } from "@/components/ui/form-card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { showToast } from "@/components/ui/toast";
import type { TestimonialRecord } from "@/lib/data/testimonials";

export function AdminTestimonialsClient({ items }: { items: TestimonialRecord[] }) {
  const [list, setList] = useState(items);
  const [editing, setEditing] = useState<TestimonialRecord | null>(null);
  const [pending, start] = useTransition();

  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    start(async () => {
      const res = await saveTestimonialAction(fd);
      if (res.success) {
        showToast("Saved", "success");
        window.location.reload();
      } else showToast("error" in res ? res.error ?? "Error" : "Error", "error");
    });
  }

  return (
    <div>
      <PageHeader
        title="Testimonials CMS"
        description="Manage stories on the home page."
        action={<Button size="sm" onClick={() => setEditing({ id: "", quote: "", author: "", role: null, impact: null, avatar_url: null, published: false, sort_order: list.length + 1 })}>Add</Button>}
      />

      <div className="space-y-3">
        {list.map((t) => (
          <div key={t.id} className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex gap-2">
              {t.published ? <Badge variant="success">Live</Badge> : <Badge variant="outline">Draft</Badge>}
            </div>
            <p className="mt-2 italic text-sm">&ldquo;{t.quote}&rdquo;</p>
            <p className="mt-2 font-semibold">{t.author}</p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setEditing(t)}>Edit</Button>
              <Button size="sm" variant="ghost" onClick={() => {
                const fd = new FormData();
                fd.set("id", t.id);
                start(async () => {
                  await deleteTestimonialAction(fd);
                  setList((l) => l.filter((i) => i.id !== t.id));
                });
              }}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <FormCard className="w-full max-w-lg bg-white">
            <form onSubmit={save} className="space-y-4">
              <input type="hidden" name="id" value={editing.id} />
              <FormField label="Quote" required><Textarea name="quote" defaultValue={editing.quote} rows={3} required /></FormField>
              <FormField label="Author" required><Input name="author" defaultValue={editing.author} required /></FormField>
              <FormField label="Role"><Input name="role" defaultValue={editing.role ?? ""} /></FormField>
              <FormField label="Impact"><Input name="impact" defaultValue={editing.impact ?? ""} /></FormField>
              <FormField label="Sort order"><Input name="sort_order" type="number" defaultValue={editing.sort_order} /></FormField>
              <label className="flex gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={editing.published} /> Published</label>
              <div className="flex gap-2">
                <Button type="submit" disabled={pending}>Save</Button>
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
              </div>
            </form>
          </FormCard>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { saveGalleryItemAction, deleteGalleryItemAction } from "@/app/actions/gallery";
import { PageHeader } from "@/components/ui/page-header";
import { FormCard } from "@/components/ui/form-card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { showToast } from "@/components/ui/toast";
import type { GalleryItem } from "@/lib/content/gallery-data";
import { GALLERY_FILTERS } from "@/lib/content/gallery-data";
import { StorageImage } from "@/components/ui/storage-image";

export function AdminGalleryClient({ items }: { items: GalleryItem[] }) {
  const [list, setList] = useState(items);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [pending, start] = useTransition();

  function startNew() {
    setEditing({
      id: "",
      title: "",
      sessionDate: new Date().toISOString().slice(0, 10),
      pillar: "Communication",
      caption: "",
      imageUrl: "",
      featured: false,
      published: true,
    });
  }

  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    start(async () => {
      const res = await saveGalleryItemAction(fd);
      if ("success" in res && res.success) {
        showToast("Gallery item saved", "success");
        window.location.reload();
      } else {
        showToast("error" in res ? res.error ?? "Error" : "Error", "error");
      }
    });
  }

  function remove(id: string) {
    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      showToast("Hub and storage photos are managed in Hubs or Storage. Remove from hub post or storage bucket.", "error");
      return;
    }
    const fd = new FormData();
    fd.set("id", id);
    start(async () => {
      await deleteGalleryItemAction(fd);
      showToast("Deleted", "success");
      setList((l) => l.filter((i) => i.id !== id));
    });
  }

  return (
    <div>
      <PageHeader
        title="Gallery CMS"
        description={`${list.length} photos shown (CMS entries, hub uploads, and storage). Add new photos or edit CMS items.`}
        action={
          <Button onClick={startNew} size="sm">
            Add photo
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <StorageImage src={item.imageUrl} alt={item.title} className="h-40 w-full object-cover" width={400} height={250} />
            <div className="p-4">
              <div className="flex flex-wrap gap-1">
                <Badge variant="blue">{item.pillar}</Badge>
                {item.featured && <Badge variant="gold">Featured</Badge>}
                {!item.published && <Badge variant="outline">Draft</Badge>}
              </div>
              <p className="mt-2 font-semibold">{item.title}</p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setEditing(item)}>Edit</Button>
                <Button size="sm" variant="ghost" onClick={() => remove(item.id)} disabled={pending}>Delete</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <FormCard className="max-h-[90vh] w-full max-w-lg overflow-y-auto bg-white">
            <form onSubmit={save} className="space-y-4" encType="multipart/form-data">
              <input type="hidden" name="id" value={editing.id} />
              <FormField label="Title" required>
                <Input name="title" defaultValue={editing.title} required />
              </FormField>
              <FormField label="Session date" required>
                <Input name="sessionDate" type="date" defaultValue={editing.sessionDate} required />
              </FormField>
              <FormField label="Pillar" required>
                <Select name="pillar" defaultValue={editing.pillar} required>
                  {GALLERY_FILTERS.filter((f) => f !== "All").map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </Select>
              </FormField>
              <FormField label="Image URL (or upload)">
                <Input name="imageUrl" defaultValue={editing.imageUrl} placeholder="https://..." />
              </FormField>
              <FormField label="Upload image">
                <Input name="image_file" type="file" accept="image/*" />
              </FormField>
              <FormField label="Caption">
                <Textarea name="caption" defaultValue={editing.caption} rows={2} />
              </FormField>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="featured" defaultChecked={editing.featured} /> Featured on home
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="published" defaultChecked={editing.published} /> Published
              </label>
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

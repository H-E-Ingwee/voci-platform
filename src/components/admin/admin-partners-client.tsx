"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { savePartnerAction, deletePartnerAction } from "@/app/actions/partners";
import { PageHeader } from "@/components/ui/page-header";
import { FormCard } from "@/components/ui/form-card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { showToast } from "@/components/ui/toast";
import type { PartnerRecord } from "@/lib/content/partner-data";

export function AdminPartnersClient({ items }: { items: PartnerRecord[] }) {
  const [list, setList] = useState(items);
  const [editing, setEditing] = useState<PartnerRecord | null>(null);
  const [pending, start] = useTransition();

  function startNew() {
    setEditing({
      id: "",
      name: "",
      category: "",
      logo_url: null,
      website_url: null,
      status: "prospect",
      sort_order: list.length + 1,
      published: true,
    });
  }

  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    start(async () => {
      const res = await savePartnerAction(fd);
      if ("success" in res && res.success) {
        showToast("Partner saved", "success");
        window.location.reload();
      } else {
        showToast("error" in res ? res.error ?? "Error" : "Error", "error");
      }
    });
  }

  function remove(id: string) {
    const fd = new FormData();
    fd.set("id", id);
    start(async () => {
      await deletePartnerAction(fd);
      showToast("Deleted", "success");
      setList((l) => l.filter((i) => i.id !== id));
    });
  }

  return (
    <div>
      <PageHeader
        title="Partners CMS"
        description="Manage partner logos for the public marquee."
        action={<Button onClick={startNew} size="sm">Add partner</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="flex h-24 items-center justify-center bg-[var(--voci-light-blue)] p-4">
              {item.logo_url ? (
                <Image src={item.logo_url} alt={item.name} width={120} height={48} className="max-h-12 object-contain" unoptimized />
              ) : (
                <span className="text-sm font-semibold text-[var(--voci-muted)]">{item.name}</span>
              )}
            </div>
            <div className="p-4">
              <div className="flex flex-wrap gap-1">
                <Badge variant={item.status === "active" ? "gold" : "outline"}>{item.status}</Badge>
                {!item.published && <Badge variant="outline">Draft</Badge>}
              </div>
              <p className="mt-2 font-semibold">{item.name}</p>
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
              <FormField label="Name" required>
                <Input name="name" defaultValue={editing.name} required />
              </FormField>
              <FormField label="Category">
                <Input name="category" defaultValue={editing.category ?? ""} />
              </FormField>
              <FormField label="Website URL">
                <Input name="website_url" defaultValue={editing.website_url ?? ""} placeholder="https://..." />
              </FormField>
              <FormField label="Logo URL (or upload below)">
                <Input name="logo_url" defaultValue={editing.logo_url ?? ""} placeholder="https://..." />
              </FormField>
              <FormField label="Upload logo">
                <Input name="logo_file" type="file" accept="image/*" />
              </FormField>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Status">
                  <Select name="status" defaultValue={editing.status}>
                    <option value="active">Active</option>
                    <option value="prospect">Prospect</option>
                  </Select>
                </FormField>
                <FormField label="Sort order">
                  <Input name="sort_order" type="number" defaultValue={editing.sort_order} />
                </FormField>
              </div>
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

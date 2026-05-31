"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateMessageStatusAction } from "@/app/actions/assignments";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { showToast } from "@/components/ui/toast";
import { formatDateTime } from "@/lib/utils";
import type { ContactMessage, PartnerInquiry } from "@/lib/data/messages";

export function AdminMessagesClient({
  contacts,
  partners,
}: {
  contacts: ContactMessage[];
  partners: PartnerInquiry[];
}) {
  const [pending, start] = useTransition();
  const router = useRouter();

  function markRead(table: "contact_messages" | "partner_inquiries", id: string) {
    const fd = new FormData();
    fd.set("table", table);
    fd.set("id", id);
    fd.set("status", "read");
    start(async () => {
      const res = await updateMessageStatusAction(fd);
      if (res.success) {
        showToast("Marked as read", "success");
        router.refresh();
      } else {
        showToast(res.error ?? "Update failed", "error");
      }
    });
  }

  return (
    <div>
      <PageHeader title="Messages" description="Contact form submissions and partner inquiries." />

      <h2 className="mt-8 font-display text-xl font-bold text-[var(--voci-gold)]">Contact messages</h2>
      <div className="mt-4 space-y-3">
        {contacts.length === 0 ? (
          <p className="text-sm opacity-70">No contact messages yet.</p>
        ) : (
          contacts.map((m) => (
            <Card key={m.id} className="bg-white p-4 text-[var(--voci-navy)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{m.subject}</p>
                  <p className="text-sm opacity-70">
                    {m.name} · {m.email} · {formatDateTime(m.created_at)}
                  </p>
                </div>
                <Badge variant={m.status === "new" ? "gold" : "blue"}>{m.status}</Badge>
              </div>
              <p className="mt-3 text-sm whitespace-pre-wrap">{m.message}</p>
              {m.status === "new" && (
                <Button
                  size="sm"
                  className="mt-3"
                  disabled={pending}
                  onClick={() => markRead("contact_messages", m.id)}
                >
                  Mark read
                </Button>
              )}
            </Card>
          ))
        )}
      </div>

      <h2 className="mt-10 font-display text-xl font-bold text-[var(--voci-gold)]">Partner inquiries</h2>
      <div className="mt-4 space-y-3">
        {partners.length === 0 ? (
          <p className="text-sm opacity-70">No partner inquiries yet.</p>
        ) : (
          partners.map((p) => (
            <Card key={p.id} className="bg-white p-4 text-[var(--voci-navy)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{p.org_name}</p>
                  <p className="text-sm opacity-70">
                    {p.contact_name} · {p.email} · {formatDateTime(p.created_at)}
                  </p>
                </div>
                <Badge variant={p.status === "new" ? "gold" : "blue"}>{p.status}</Badge>
              </div>
              <p className="mt-2 text-sm">
                {p.org_type} · {p.intent}
                {p.geography ? ` · ${p.geography}` : ""}
              </p>
              {p.message && <p className="mt-2 text-sm whitespace-pre-wrap">{p.message}</p>}
              {p.status === "new" && (
                <Button
                  size="sm"
                  className="mt-3"
                  disabled={pending}
                  onClick={() => markRead("partner_inquiries", p.id)}
                >
                  Mark read
                </Button>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

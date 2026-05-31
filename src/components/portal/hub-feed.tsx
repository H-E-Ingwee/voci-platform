"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";

const demoPosts = [
  { id: "p1", author: "Demo Member", time: "2 hours ago", body: "Great insights from today's session on vocal dynamics!", likes: 3 },
  { id: "p2", author: "Member 2", time: "Yesterday", body: "Sharing my personal brand draft for feedback.", likes: 5 },
];

export function HubFeed({ hubName }: { hubName: string }) {
  const [posts] = useState(demoPosts);

  return (
    <div className="space-y-4">
      {posts.map((p) => (
        <div key={p.id} className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--voci-blue)] text-sm font-bold text-white">
              {p.author.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-[var(--voci-dark-blue)]">{p.author}</p>
              <p className="text-xs text-[var(--voci-muted)]">{p.time}</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-[var(--voci-gray-text)]">{p.body}</p>
          <div className="mt-3 flex gap-4 text-xs text-[var(--voci-muted)]">
            <button type="button" onClick={() => showToast("Like recorded!", "success")}>♥ {p.likes}</button>
            <button type="button">Comment</button>
          </div>
        </div>
      ))}
      <Button variant="outline" onClick={() => showToast("Post published!", "success")}>
        New post to {hubName}
      </Button>
    </div>
  );
}

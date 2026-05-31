"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";
import { GALLERY_FILTERS } from "@/lib/content/gallery-data";

export function SessionGallery({
  items,
  showFilters = true,
  limit,
}: {
  items: GalleryItem[];
  showFilters?: boolean;
  limit?: number;
}) {
  const [filter, setFilter] = useState<GalleryPillar | "All">("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    filter === "All" ? items : items.filter((i) => i.pillar === filter);
  const display = limit ? filtered.slice(0, limit) : filtered;

  return (
    <>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                filter === f
                  ? "bg-[var(--voci-blue)] text-white"
                  : "bg-[var(--voci-light-blue)] text-[var(--voci-dark-blue)] hover:bg-[var(--voci-blue)]/10"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {display.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightbox(item)}
            className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl shadow-md transition hover:shadow-xl"
          >
            <div className="relative">
              <Image
                src={item.imageUrl}
                alt={item.title}
                width={800}
                height={600}
                className="h-auto w-full object-cover transition duration-300 group-hover:scale-105"
                unoptimized
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                <div className="text-left text-white">
                  <p className="text-xs font-semibold uppercase text-[var(--voci-gold)]">{item.pillar}</p>
                  <p className="font-display font-bold">{item.title}</p>
                </div>
                <ZoomIn className="absolute right-4 top-4 text-white" size={24} />
              </div>
            </div>
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-2xl bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-full bg-black/10 p-2"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <Image
              src={lightbox.imageUrl}
              alt={lightbox.title}
              width={1200}
              height={800}
              className="max-h-[60vh] w-full rounded-xl object-contain"
              unoptimized
            />
            <div className="mt-4 px-2">
              <p className="text-xs font-bold uppercase text-[var(--voci-red)]">{lightbox.pillar}</p>
              <h3 className="font-display text-xl font-bold">{lightbox.title}</h3>
              <p className="mt-2 text-sm text-[var(--voci-muted)]">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/content/brand";
import { Play } from "lucide-react";

interface VideoFeatureProps {
  title: string;
  description: string;
  videoSrc?: string;
  posterSrc?: string;
  ctaText?: string;
  ctaHref?: string;
}

export function VideoFeature({
  title,
  description,
  videoSrc,
  posterSrc,
  ctaText = "Watch the story",
  ctaHref = "/contact",
}: VideoFeatureProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const poster = posterSrc || BRAND.aboutImage;

  return (
    <section className="rounded-[2rem] border border-[var(--voci-blue)]/10 bg-white shadow-2xl">
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="p-8">
          <p className="section-subtitle text-[var(--voci-red)]">STUDENT STORY</p>
          <h2 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)] mt-4">
            {title}
          </h2>
          <p className="mt-4 text-[var(--voci-gray-text)] leading-relaxed text-lg">
            {description}
          </p>
          <div className="mt-8">
            <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white" onClick={() => setIsPlaying(true)}>
              {ctaText}
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-950">
          {videoSrc && isPlaying ? (
            <video
              controls
              autoPlay
              className="h-full w-full min-h-[320px] object-cover"
              src={videoSrc}
              poster={poster}
            />
          ) : (
            <div className="relative h-full min-h-[320px]">
              <Image src={poster} alt={title} fill className="object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-black/30" />
              <button
                type="button"
                aria-label="Play video"
                onClick={() => setIsPlaying(true)}
                className="absolute inset-x-0 top-1/2 mx-auto flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--voci-dark-blue)] shadow-lg shadow-black/20 transition hover:scale-105"
              >
                <Play className="w-8 h-8" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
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
  videoSrc = BRAND.storyVideoUrl || undefined,
  posterSrc,
  ctaText = "Watch the story",
  ctaHref = "/about",
}: VideoFeatureProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const poster = posterSrc || BRAND.aboutImageFallback;
  const hasVideo = Boolean(videoSrc);

  return (
    <section className="rounded-[2rem] border border-[var(--voci-blue)]/10 bg-white shadow-2xl">
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="p-8">
          <p className="section-subtitle text-[var(--voci-red)]">STUDENT STORY</p>
          <h2 className="mt-4 font-display text-4xl font-bold text-[var(--voci-dark-blue)]">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--voci-gray-text)]">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {hasVideo ? (
              <Button
                size="lg"
                className="btn-pill bg-[var(--voci-gold)] px-8 text-[var(--voci-dark-blue)]"
                onClick={() => setIsPlaying(true)}
              >
                {ctaText}
              </Button>
            ) : null}
            <Link href={ctaHref}>
              <Button size="lg" variant="outline" className="btn-pill px-8">
                Learn more
              </Button>
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-950">
          {hasVideo && isPlaying ? (
            <video
              controls
              autoPlay
              className="h-full min-h-[320px] w-full object-cover"
              src={videoSrc}
              poster={poster}
            />
          ) : (
            <div className="relative h-full min-h-[320px]">
              <Image src={poster} alt={title} fill className="object-cover" unoptimized={poster.startsWith("http")} />
              <div className="pointer-events-none absolute inset-0 bg-black/40" />
              {hasVideo ? (
                <button
                  type="button"
                  aria-label="Play video"
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-x-0 top-1/2 mx-auto flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--voci-dark-blue)] shadow-lg transition hover:scale-105"
                >
                  <Play className="h-8 w-8" />
                </button>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-sm">
                    <Play className="h-7 w-7 text-white/90" />
                  </div>
                  <p className="rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--voci-dark-blue)]">
                    Video coming soon
                  </p>
                  <p className="max-w-xs text-sm text-white/90">
                    Cohort highlights reel in production — explore the gallery and cohort report meanwhile.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

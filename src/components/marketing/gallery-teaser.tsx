import Link from "next/link";
import Image from "next/image";
import { getFeaturedGallery } from "@/lib/content/gallery";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export async function GalleryTeaser() {
  const items = await getFeaturedGallery(4);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="group overflow-hidden rounded-2xl shadow-md transition hover:shadow-xl">
            <div className="relative h-48">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 p-4 text-white">
                <p className="text-xs font-bold uppercase text-[var(--voci-gold)]">{item.pillar}</p>
                <p className="text-sm font-semibold">{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link href="/gallery">
          <Button variant="outline" className="btn-pill gap-2">
            View full gallery <ArrowRight size={16} />
          </Button>
        </Link>
      </div>
    </div>
  );
}

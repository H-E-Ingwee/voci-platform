import Link from "next/link";
import { getFeaturedGallery } from "@/lib/content/gallery";
import { StorageImage } from "@/components/ui/storage-image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export async function GalleryTeaser() {
  const items = await getFeaturedGallery(4);

  if (items.length === 0) return null;

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="group overflow-hidden rounded-2xl shadow-md transition hover:shadow-xl">
            <div className="relative h-48">
              <StorageImage
                src={item.imageUrl}
                alt={item.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                width={400}
                height={300}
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

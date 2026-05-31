import { GALLERY_ITEMS, type GalleryItem } from "@/lib/content/gallery-data";
import { demoStore } from "@/lib/demo-store";

export function getGalleryItems(): GalleryItem[] {
  if (demoStore.galleryItems.length > 0) return demoStore.galleryItems;
  return GALLERY_ITEMS;
}

export function getAdminGalleryItems(): GalleryItem[] {
  return demoStore.galleryItems.length > 0 ? demoStore.galleryItems : [...GALLERY_ITEMS];
}

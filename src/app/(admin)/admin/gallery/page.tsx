import { getAdminGalleryItems } from "@/lib/data/gallery";
import { AdminGalleryClient } from "@/components/admin/admin-gallery-client";

export default async function AdminGalleryPage() {
  const items = await getAdminGalleryItems();
  return <AdminGalleryClient items={items} />;
}

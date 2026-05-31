import { getAdminGalleryItems } from "@/lib/gallery";
import { AdminGalleryClient } from "@/components/admin/admin-gallery-client";

export default function AdminGalleryPage() {
  const items = getAdminGalleryItems();
  return <AdminGalleryClient items={items} />;
}

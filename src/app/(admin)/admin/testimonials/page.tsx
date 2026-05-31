import { getAdminTestimonials } from "@/lib/data/testimonials";
import { AdminTestimonialsClient } from "@/components/admin/admin-testimonials-client";

export default async function AdminTestimonialsPage() {
  const items = await getAdminTestimonials();
  return <AdminTestimonialsClient items={items} />;
}

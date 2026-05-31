import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Gallery",
  "Session gallery from VOCI Cohort 1 — communication training, branding workshops, leadership sessions, and hub formation at MUT."
);

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}

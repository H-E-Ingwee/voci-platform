export type GalleryPillar = "Communication" | "Branding" | "Leadership" | "Hubs" | "Foundation";

export interface GalleryItem {
  id: string;
  title: string;
  sessionDate: string;
  pillar: GalleryPillar;
  caption: string;
  imageUrl: string;
  featured: boolean;
  published: boolean;
}

export const GALLERY_FILTERS: (GalleryPillar | "All")[] = [
  "All",
  "Communication",
  "Branding",
  "Leadership",
  "Hubs",
  "Foundation",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Foundation & Orientation",
    sessionDate: "2026-01-10",
    pillar: "Foundation",
    caption: "Cohort 1 orientation at MUT — setting expectations and culture.",
    imageUrl: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: true,
    published: true,
  },
  {
    id: "g2",
    title: "Identity, Purpose & Personal Vision",
    sessionDate: "2026-01-15",
    pillar: "Communication",
    caption: "Members exploring self-awareness and personal vision.",
    imageUrl: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: true,
    published: true,
  },
  {
    id: "g3",
    title: "The Power of Words & Precision",
    sessionDate: "2026-01-17",
    pillar: "Communication",
    caption: "Voice recording exercises and precision in communication.",
    imageUrl: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: true,
    published: true,
  },
  {
    id: "g4",
    title: "Active Listening & Feedback",
    sessionDate: "2026-01-22",
    pillar: "Communication",
    caption: "Deepening listening skills and the feedback loop.",
    imageUrl: "https://images.pexels.com/photos/3184428/pexels-photo-3184428.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: false,
    published: true,
  },
  {
    id: "g5",
    title: "VOCI Hubs Launch",
    sessionDate: "2026-01-24",
    pillar: "Hubs",
    caption: "Formation of four thematic VOCI Hubs.",
    imageUrl: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: true,
    published: true,
  },
  {
    id: "g6",
    title: "Structuring a Powerful Speech",
    sessionDate: "2026-01-30",
    pillar: "Communication",
    caption: "Speech structure and audience engagement drills.",
    imageUrl: "https://images.pexels.com/photos/2039947/pexels-photo-2039947.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: false,
    published: true,
  },
  {
    id: "g7",
    title: "Vocal Dynamics & Body Language",
    sessionDate: "2026-02-05",
    pillar: "Communication",
    caption: "Voice projection and non-verbal communication.",
    imageUrl: "https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: false,
    published: true,
  },
  {
    id: "g8",
    title: "Personal Branding Workshop",
    sessionDate: "2026-02-20",
    pillar: "Branding",
    caption: "Building authentic personal brands online and offline.",
    imageUrl: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: false,
    published: true,
  },
];

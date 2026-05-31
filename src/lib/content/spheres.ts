import {
  Landmark,
  Briefcase,
  Rocket,
  Church,
  Users,
  GraduationCap,
  Megaphone,
  Palette,
} from "lucide-react";
import type { SphereItem } from "@/components/marketing/sections/sphere-cards";

export const MARKETING_SPHERES: SphereItem[] = [
  { title: "Government", desc: "Raising voices in civic spaces", icon: Landmark },
  { title: "Economics", desc: "Empowering entrepreneurship", icon: Briefcase },
  { title: "Science & Technology", desc: "Innovation through communication", icon: Rocket },
  { title: "Church & Faith", desc: "Values-driven leadership", icon: Church },
  { title: "Family", desc: "Strengthening relationships", icon: Users },
  { title: "Education", desc: "Transforming learning spaces", icon: GraduationCap },
  { title: "Communication & Media", desc: "Narrative shaping power", icon: Megaphone },
  { title: "Arts & Entertainment", desc: "Creative expression & influence", icon: Palette },
];

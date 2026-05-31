import {
  CheckCircle,
  Sparkles,
  Zap,
  Target,
  Users,
  Lightbulb,
  Award,
  Network,
} from "lucide-react";
import type { ValueItem } from "@/components/marketing/sections/value-grid";

export const MARKETING_VALUES: ValueItem[] = [
  {
    name: "Integrity",
    desc: "Honest, authentic action and speech in all we do",
    icon: CheckCircle,
    color: "text-[var(--voci-blue)]",
    bg: "bg-blue-50",
  },
  {
    name: "Excellence",
    desc: "Highest standards in communication and leadership",
    icon: Award,
    color: "text-[var(--voci-red)]",
    bg: "bg-red-50",
  },
  {
    name: "Empowerment",
    desc: "Unlocking individual potential for personal and societal growth",
    icon: Zap,
    color: "text-[var(--voci-gold)]",
    bg: "bg-yellow-50",
  },
  {
    name: "Impact",
    desc: "Prioritizing measurable positive change",
    icon: Target,
    color: "text-[var(--voci-dark-blue)]",
    bg: "bg-slate-50",
  },
  {
    name: "Collaboration",
    desc: "Building supportive, influential networks",
    icon: Network,
    color: "text-[var(--voci-blue)]",
    bg: "bg-blue-50",
  },
  {
    name: "Creativity",
    desc: "Innovative communication and problem-solving",
    icon: Lightbulb,
    color: "text-[var(--voci-red)]",
    bg: "bg-red-50",
  },
];

export const HOME_VALUES: ValueItem[] = [
  {
    name: "Integrity",
    desc: "Honest and authentic action",
    icon: CheckCircle,
    color: "text-[var(--voci-blue)]",
    bg: "bg-blue-50",
  },
  {
    name: "Excellence",
    desc: "Highest standards always",
    icon: Sparkles,
    color: "text-[var(--voci-red)]",
    bg: "bg-red-50",
  },
  {
    name: "Empowerment",
    desc: "Unlock potential for growth",
    icon: Zap,
    color: "text-[var(--voci-gold)]",
    bg: "bg-yellow-50",
  },
  {
    name: "Impact",
    desc: "Measurable positive change",
    icon: Target,
    color: "text-[var(--voci-dark-blue)]",
    bg: "bg-slate-50",
  },
  {
    name: "Collaboration",
    desc: "Supportive, influential networks",
    icon: Users,
    color: "text-[var(--voci-blue)]",
    bg: "bg-blue-50",
  },
  {
    name: "Creativity",
    desc: "Innovative communication",
    icon: Lightbulb,
    color: "text-[var(--voci-red)]",
    bg: "bg-red-50",
  },
];

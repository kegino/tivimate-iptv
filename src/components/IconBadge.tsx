import {
  Zap,
  Tv,
  Film,
  Trophy,
  ShieldCheck,
  Headphones,
  Laptop,
  Smartphone,
  Wifi,
  Layers,
  Clock,
  Sparkles,
} from "lucide-react";
import type { IconKey } from "@/content/types";

const ICONS = {
  zap: Zap,
  tv: Tv,
  film: Film,
  trophy: Trophy,
  shield: ShieldCheck,
  headphones: Headphones,
  laptop: Laptop,
  smartphone: Smartphone,
  wifi: Wifi,
  layers: Layers,
  clock: Clock,
  sparkles: Sparkles,
} as const;

export function FeatureIcon({ name, className = "size-5" }: { name: IconKey; className?: string }) {
  const Icon = ICONS[name] ?? Zap;
  return <Icon className={className} aria-hidden="true" />;
}

import {
  Snowflake,
  Wifi,
  Fence,
  Bath,
  ShowerHead,
  Sparkles,
  Mountain,
  ConciergeBell,
  Car,
  Sparkle,
  Clock,
  UtensilsCrossed,
  TreePine,
  Shield,
  Ban,
  Circle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Snowflake,
  Wifi,
  Fence,
  Bath,
  ShowerHead,
  Sparkles,
  Mountain,
  ConciergeBell,
  Car,
  Sparkle,
  Clock,
  UtensilsCrossed,
  TreePine,
  Shield,
  Ban,
  Circle,
};

export function getIcon(iconName: string): LucideIcon {
  return iconMap[iconName] ?? Circle;
}

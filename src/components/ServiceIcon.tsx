import {
  Bot,
  Briefcase,
  Building2,
  Compass,
  Cpu,
  Dumbbell,
  Film,
  Globe,
  GraduationCap,
  Megaphone,
  Palette,
  Rocket,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Store,
  Target,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";
import type { IndustryItem, ServiceItem, ValueProp } from "@/data/site-data";

export function ValuePropIcon({ icon }: { icon: ValueProp["icon"] }) {
  const props = { size: 22, strokeWidth: 1.7, "aria-hidden": true as const };
  switch (icon) {
    case "compass":
      return <Compass {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    case "trending":
      return <TrendingUp {...props} />;
  }
}

export function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const props = { size: 22, strokeWidth: 1.65, "aria-hidden": true as const };
  switch (icon) {
    case "strategy":
      return <Compass {...props} />;
    case "social":
      return <Share2 {...props} />;
    case "meta":
      return <Megaphone {...props} />;
    case "google":
      return <Target {...props} />;
    case "web":
      return <Globe {...props} />;
    case "branding":
      return <Palette {...props} />;
    case "video":
      return <Film {...props} />;
    case "seo":
      return <Search {...props} />;
    case "ai":
      return <Bot {...props} />;
    case "consulting":
      return <Briefcase {...props} />;
  }
}

export function IndustryIcon({ icon }: { icon: IndustryItem["icon"] }) {
  const props = { size: 22, strokeWidth: 1.65, "aria-hidden": true as const };
  switch (icon) {
    case "stethoscope":
      return <Stethoscope {...props} />;
    case "utensils":
      return <UtensilsCrossed {...props} />;
    case "dumbbell":
      return <Dumbbell {...props} />;
    case "shopping":
      return <ShoppingBag {...props} />;
    case "graduation":
      return <GraduationCap {...props} />;
    case "building":
      return <Building2 {...props} />;
    case "rocket":
      return <Rocket {...props} />;
    case "store":
      return <Store {...props} />;
  }
}

import { Badge } from "@/shared/components/ui/badge";
import { SocialPlatform } from "../types";
import { cn } from "@/lib/utils";
import { 
  Instagram, 
  Youtube, 
  Facebook, 
  Linkedin, 
  Globe,
  Video
} from "lucide-react";

interface SocialPlatformBadgeProps {
  platform: SocialPlatform;
  className?: string;
}

const platformMap: Record<SocialPlatform, { label: string; icon: any; className: string }> = {
  TIKTOK: { label: "TikTok", icon: Video, className: "bg-black text-white border-transparent" },
  INSTAGRAM: { label: "Instagram", icon: Instagram, className: "bg-gradient-to-r from-pink-500 to-orange-400 text-white border-transparent" },
  YOUTUBE: { label: "YouTube", icon: Youtube, className: "bg-red-600 text-white border-transparent" },
  FACEBOOK: { label: "Facebook", icon: Facebook, className: "bg-blue-600 text-white border-transparent" },
  LINKEDIN: { label: "LinkedIn", icon: Linkedin, className: "bg-blue-700 text-white border-transparent" },
  OTHER: { label: "Autre", icon: Globe, className: "bg-slate-500 text-white border-transparent" },
};

export function SocialPlatformBadge({ platform, className }: SocialPlatformBadgeProps) {
  const config = platformMap[platform] || platformMap.OTHER;
  const Icon = config.icon;
  
  return (
    <Badge variant="outline" className={cn("font-bold gap-1.5 px-2 py-0.5 text-[10px] uppercase tracking-wider", config.className, className)}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}

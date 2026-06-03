"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { cn } from "@/lib/utils";

interface AppAvatarProps {
  name: string;
  src?: string;
  email?: string;
  className?: string;
  fallbackClassName?: string;
}

const AVATAR_COLORS = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-violet-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-cyan-500",
  "bg-orange-500",
  "bg-indigo-500",
];

export function AppAvatar({ name, src, email, className, fallbackClassName }: AppAvatarProps) {
  // Safe fallback for color generation key
  const colorKey = email || name || "?";
  const colorIndex = colorKey.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % AVATAR_COLORS.length;
  const initial = (name || email || "?").substring(0, 1).toUpperCase();

  return (
    <Avatar className={cn("h-8 w-8 border border-background shadow-sm shrink-0", className)}>
      {src && <AvatarImage src={src} alt={name} className="object-cover" />}
      <AvatarFallback className={cn("text-white font-bold", AVATAR_COLORS[colorIndex], fallbackClassName)}>
        {initial}
      </AvatarFallback>
    </Avatar>
  );
}

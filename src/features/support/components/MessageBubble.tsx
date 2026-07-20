"use client";

import { Mic } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { SupportMessage } from "../types";

interface MessageBubbleProps {
  message: SupportMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  if (message.sender_type === "system") {
    return (
      <div className="flex justify-center py-2">
        <span className="max-w-[80%] rounded-full bg-muted px-3 py-1 text-center text-xs text-muted-foreground">
          {message.body}
        </span>
      </div>
    );
  }

  const isTeam = message.sender_type === "team";

  return (
    <div className={cn("flex", isTeam ? "justify-end" : "justify-start")}>
      <div className={cn("flex max-w-[75%] flex-col gap-1", isTeam ? "items-end" : "items-start")}>
        <div
          className={cn(
            "whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm shadow-sm",
            isTeam
              ? "rounded-br-sm bg-primary text-primary-foreground"
              : "rounded-bl-sm bg-muted text-foreground"
          )}
        >
          {message.body}
        </div>
        <div className="flex items-center gap-1.5 px-1 text-[11px] text-muted-foreground">
          {message.source === "voice" && (
            <span className="flex items-center gap-0.5">
              <Mic className="h-3 w-3" /> vocal
            </span>
          )}
          <span>{format(new Date(message.created_at), "HH:mm", { locale: fr })}</span>
        </div>
      </div>
    </div>
  );
}

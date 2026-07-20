"use client";

import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { SupportConversationSummary } from "../types";
import { isAwaitingReply } from "../utils";

interface ConversationListItemProps {
  conversation: SupportConversationSummary;
  isActive: boolean;
  onSelect: () => void;
}

export function ConversationListItem({
  conversation,
  isActive,
  onSelect,
}: ConversationListItemProps) {
  const pending = isAwaitingReply(conversation);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "w-full flex items-start gap-3 rounded-lg px-3 py-3 text-left transition-colors",
        isActive ? "bg-primary/10" : "hover:bg-accent"
      )}
    >
      <AppAvatar name={conversation.user_name} email={conversation.user_email} className="h-10 w-10 mt-0.5" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "truncate text-sm",
              pending ? "font-bold text-foreground" : "font-medium text-foreground"
            )}
          >
            {conversation.user_name}
          </span>
          <span className="shrink-0 text-[11px] text-muted-foreground">
            {formatDistanceToNow(new Date(conversation.updated_at), { addSuffix: true, locale: fr })}
          </span>
        </div>
        <p
          className={cn(
            "mt-0.5 truncate text-xs",
            pending ? "text-foreground/80 font-medium" : "text-muted-foreground"
          )}
        >
          {conversation.last_message_preview || "Aucun message pour l'instant"}
        </p>
      </div>
      {pending && (
        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" aria-label="En attente de réponse" />
      )}
    </button>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { MessageCircleOff } from "lucide-react";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import { Badge } from "@/shared/components/ui/badge";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { MessageBubble } from "./MessageBubble";
import { MessageComposer } from "./MessageComposer";
import { useSupportConversation, useReplyToSupportConversation } from "../hooks/use-support";
import { SupportConversationSummary } from "../types";

interface ConversationThreadProps {
  summary: SupportConversationSummary;
}

export function ConversationThread({ summary }: ConversationThreadProps) {
  const { data: conversation, isLoading } = useSupportConversation(summary.id);
  const { mutate: reply, isPending } = useReplyToSupportConversation();
  const bottomRef = useRef<HTMLDivElement>(null);

  const messages = conversation?.messages ?? [];
  const status = conversation?.status ?? summary.status;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleSend = (body: string) => {
    reply({ id: summary.id, body });
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border p-4">
        <div className="flex items-center gap-3">
          <AppAvatar name={summary.user_name} email={summary.user_email} className="h-10 w-10" />
          <div>
            <p className="text-sm font-bold leading-tight">{summary.user_name}</p>
            <p className="text-xs text-muted-foreground">{summary.user_email}</p>
          </div>
        </div>
        <Badge variant={status === "open" ? "success" : "outline"}>
          {status === "open" ? "Ouverte" : "Fermée"}
        </Badge>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-3 p-4">
          {isLoading &&
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className={`h-12 w-2/3 rounded-2xl ${i % 2 === 0 ? "" : "ml-auto"}`} />
            ))}

          {!isLoading && messages.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-2 py-16 text-center text-muted-foreground">
              <MessageCircleOff className="h-6 w-6" />
              <p className="text-sm">Pas encore de message dans cette conversation.</p>
            </div>
          )}

          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      <MessageComposer onSend={handleSend} isSending={isPending} />
    </div>
  );
}

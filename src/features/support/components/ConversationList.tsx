"use client";

import { useMemo, useState } from "react";
import { Search, Inbox } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { ConversationListItem } from "./ConversationListItem";
import { SupportConversationSummary } from "../types";
import { isAwaitingReply } from "../utils";

interface ConversationListProps {
  conversations: SupportConversationSummary[];
  isLoading: boolean;
  selectedId: number | null;
  onSelect: (conversation: SupportConversationSummary) => void;
}

export function ConversationList({
  conversations,
  isLoading,
  selectedId,
  onSelect,
}: ConversationListProps) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"all" | "pending">("all");

  const pendingCount = useMemo(
    () => conversations.filter(isAwaitingReply).length,
    [conversations]
  );

  const filtered = useMemo(() => {
    const bySearch = query.trim()
      ? conversations.filter((c) =>
          `${c.user_name} ${c.user_email}`.toLowerCase().includes(query.trim().toLowerCase())
        )
      : conversations;
    return tab === "pending" ? bySearch.filter(isAwaitingReply) : bySearch;
  }, [conversations, query, tab]);

  return (
    <div className="flex h-full flex-col border-r border-border">
      <div className="space-y-3 border-b border-border p-4">
        <div>
          <h2 className="text-lg font-bold">Support</h2>
          <p className="text-xs text-muted-foreground">
            Discutez avec les utilisateurs qui vous contactent
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un utilisateur…"
            className="pl-8"
          />
        </div>
        <Tabs value={tab} onValueChange={(v) => setTab(v as "all" | "pending")}>
          <TabsList className="w-full">
            <TabsTrigger value="all" className="flex-1">
              Toutes
            </TabsTrigger>
            <TabsTrigger value="pending" className="flex-1">
              En attente{pendingCount > 0 ? ` (${pendingCount})` : ""}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-1 p-2">
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 px-3 py-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3 w-2/3" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </div>
            ))}

          {!isLoading && filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
              <div className="rounded-full bg-muted p-3">
                <Inbox className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">Aucune conversation</p>
              <p className="max-w-[200px] text-xs text-muted-foreground">
                {tab === "pending"
                  ? "Aucune conversation n'attend de réponse."
                  : "Les messages de vos utilisateurs apparaîtront ici."}
              </p>
            </div>
          )}

          {filtered.map((conversation) => (
            <ConversationListItem
              key={conversation.id}
              conversation={conversation}
              isActive={conversation.id === selectedId}
              onSelect={() => onSelect(conversation)}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

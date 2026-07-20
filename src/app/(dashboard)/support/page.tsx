"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, MessagesSquare } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { ConversationList } from "@/features/support/components/ConversationList";
import { ConversationThread } from "@/features/support/components/ConversationThread";
import { useSupportConversations } from "@/features/support/hooks/use-support";
import { SupportConversationSummary } from "@/features/support/types";

export default function SupportPage() {
  const { data, isLoading } = useSupportConversations({ limit: 100 });
  const [selected, setSelected] = useState<SupportConversationSummary | null>(null);

  const conversations = data?.items ?? [];

  // Keep the selected conversation's header info fresh as the list polls,
  // and auto-select the first conversation once the inbox loads.
  useEffect(() => {
    if (!data?.items.length) return;
    if (!selected) {
      setSelected(data.items[0]);
      return;
    }
    const refreshed = data.items.find((c) => c.id === selected.id);
    if (refreshed && refreshed !== selected) {
      setSelected(refreshed);
    }
  }, [data, selected]);

  return (
    <div className="flex h-full flex-col space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
          <MessagesSquare className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Support
          </h1>
          <p className="text-muted-foreground mt-1">
            Répondez en direct aux utilisateurs qui vous contactent depuis l&apos;app.
          </p>
        </div>
      </motion.div>

      <Card className="flex-1 overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="grid h-[calc(100vh-16rem)] min-h-[560px] grid-cols-1 md:grid-cols-[340px_1fr]">
          <div className={selected ? "hidden md:block" : "block"}>
            <ConversationList
              conversations={conversations}
              isLoading={isLoading}
              selectedId={selected?.id ?? null}
              onSelect={setSelected}
            />
          </div>

          <div className={selected ? "block" : "hidden md:flex md:items-center md:justify-center"}>
            {selected ? (
              <div className="flex h-full flex-col">
                <div className="border-b border-border p-2 md:hidden">
                  <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Toutes les conversations
                  </Button>
                </div>
                <div className="flex-1 overflow-hidden">
                  <ConversationThread summary={selected} />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                <MessagesSquare className="h-8 w-8" />
                <p className="text-sm">Sélectionnez une conversation pour commencer à échanger.</p>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

"use client";

import { useState, KeyboardEvent } from "react";
import { Send, Loader2 } from "lucide-react";
import { Textarea } from "@/shared/components/ui/textarea";
import { Button } from "@/shared/components/ui/button";

interface MessageComposerProps {
  onSend: (body: string) => void;
  isSending: boolean;
  disabled?: boolean;
}

export function MessageComposer({ onSend, isSending, disabled }: MessageComposerProps) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || isSending || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-end gap-2 border-t border-border p-3">
      <Textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Écrivez votre réponse… (Entrée pour envoyer, Maj+Entrée pour un saut de ligne)"
        disabled={disabled}
        className="min-h-[44px] max-h-40 resize-none"
        rows={1}
      />
      <Button
        onClick={handleSend}
        disabled={!value.trim() || isSending || disabled}
        size="icon"
        className="h-11 w-11 shrink-0 shadow-md shadow-primary/20"
      >
        {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
      </Button>
    </div>
  );
}

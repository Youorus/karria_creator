"use client";

import { useState, useEffect } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Input }  from "@/shared/components/ui/input";
import { Label }  from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { Banknote, Loader2, Minus, Plus } from "lucide-react";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { AffiliateRecord, getAffiliateDisplayName } from "../types";

interface Props {
  record:    AffiliateRecord | null;
  onClose:   () => void;
  onConfirm: (amount: number, note: string) => void;
  isLoading: boolean;
}

export function PayoutModal({ record, onClose, onConfirm, isLoading }: Props) {
  const [amount, setAmount] = useState(0);
  const [note,   setNote]   = useState("");

  useEffect(() => {
    if (record) {
      setAmount(record.pending_payout_eur);
      setNote("");
    }
  }, [record]);

  if (!record) return null;

  const name = getAffiliateDisplayName(record);

  return (
    <Dialog open={!!record} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2.5 rounded-full bg-emerald-500/10">
              <Banknote className="h-5 w-5 text-emerald-500" />
            </div>
            <DialogTitle>Traiter un paiement</DialogTitle>
          </div>
          <DialogDescription>
            Versez les commissions dues à <span className="font-semibold text-foreground">{name}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4">
          {/* Summary */}
          <div className="rounded-xl bg-muted/30 border p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Affilié</span>
              <span className="font-semibold">{name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Code promo</span>
              <code className="font-mono text-xs bg-muted px-2 py-0.5 rounded">{record.promo_code}</code>
            </div>
            <div className="flex justify-between border-t border-border/50 pt-2">
              <span className="text-muted-foreground">En attente</span>
              <span className="font-black text-amber-500">{record.pending_payout_eur.toFixed(2)}€</span>
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label className="font-bold">Montant à verser (€)</Label>
              <InfoTooltip
                content="Montant exact du virement. Peut être inférieur au total en attente (versement partiel). Ne peut pas dépasser le montant en attente."
                side="right"
              />
            </div>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-10 w-10 shrink-0"
                onClick={() => setAmount((v) => Math.max(0, parseFloat((v - 10).toFixed(2))))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                type="number"
                value={amount}
                min={0}
                max={record.pending_payout_eur}
                step={0.01}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="text-center font-black text-lg h-10"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-10 w-10 shrink-0"
                onClick={() => setAmount((v) => Math.min(record.pending_payout_eur, parseFloat((v + 10).toFixed(2))))}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs text-muted-foreground w-full"
              onClick={() => setAmount(record.pending_payout_eur)}
            >
              Tout verser ({record.pending_payout_eur.toFixed(2)}€)
            </Button>
          </div>

          {/* Note */}
          <div className="space-y-2">
            <Label className="font-bold">Note (optionnel)</Label>
            <Textarea
              placeholder="Ex: Virement SEPA du 03/06/2026..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="resize-none min-h-[72px]"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose} disabled={isLoading}>Annuler</Button>
          <Button
            className="bg-emerald-500 hover:bg-emerald-600 text-white min-w-[120px] glow-primary"
            onClick={() => onConfirm(amount, note)}
            disabled={isLoading || amount <= 0 || amount > record.pending_payout_eur}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              `Confirmer ${amount.toFixed(2)}€`
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

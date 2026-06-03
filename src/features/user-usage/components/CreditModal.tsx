"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { UsageRecord } from "../types";
import { Gift, Loader2, Minus, Plus } from "lucide-react";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { FEATURE_LABELS } from "@/features/finops/types";

interface CreditModalProps {
  record: UsageRecord | null;
  onClose: () => void;
  onConfirm: (newUsed: number) => void;
  isLoading: boolean;
}

export function CreditModal({ record, onClose, onConfirm, isLoading }: CreditModalProps) {
  const [newValue, setNewValue] = useState<number>(record?.used ?? 0);

  useEffect(() => {
    if (record) setNewValue(record.used);
  }, [record]);

  if (!record) return null;

  const handleAdjust = (amount: number) => {
    setNewValue(Math.max(0, newValue + amount));
  };

  return (
    <Dialog open={!!record} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
              <Gift className="h-6 w-6" />
            </div>
            <DialogTitle className="text-xl">Offrir des crédits</DialogTitle>
          </div>
          <DialogDescription>
            Ajustez manuellement la consommation de l&apos;utilisateur pour {FEATURE_LABELS[record.feature_code as keyof typeof FEATURE_LABELS] || record.feature_code}.
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 space-y-6">
          <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-muted/30 border">
            <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Utilisateur actuel</span>
            <span className="font-bold text-slate-900 dark:text-slate-100">{record.user_email}</span>
            <div className="flex justify-between items-center mt-2 pt-2 border-t border-border/50">
               <span className="text-xs">Consommation actuelle</span>
               <span className="text-sm font-black">{record.used} / {record.limit}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Label className="font-bold">Nouvelle valeur consommée</Label>
              <InfoTooltip content="Représente le nouveau total de crédits utilisés. Pour 'offrir' des crédits, réduisez cette valeur (ex: si used=50, mettre 30 rend 20 crédits). Augmentez-la uniquement pour régulariser un usage non comptabilisé ou pénaliser un abus." />
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="icon" 
                className="h-10 w-10 shrink-0" 
                onClick={() => handleAdjust(-10)}
                disabled={newValue <= 0}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input 
                type="number" 
                value={newValue}
                onChange={(e) => setNewValue(parseInt(e.target.value) || 0)}
                className="text-center font-black text-lg h-10"
              />
              <Button 
                variant="outline" 
                size="icon" 
                className="h-10 w-10 shrink-0" 
                onClick={() => handleAdjust(10)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-[10px] text-center text-muted-foreground italic">
              Note : Baisser la valeur &quot;utilisée&quot; revient à rendre des crédits disponibles.
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose} disabled={isLoading}>Annuler</Button>
          <Button 
            className="glow-primary min-w-[120px]" 
            onClick={() => onConfirm(newValue)}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Confirmer"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

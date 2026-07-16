"use client";

import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Edit2, Banknote, MousePointerClick, TrendingUp } from "lucide-react";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import {
  AffiliateRecord, AFFILIATE_STATUS_COLORS, AFFILIATE_STATUS_LABELS,
  getAffiliateDisplayName,
} from "../types";
import { cn } from "@/lib/utils";

interface Props {
  record: AffiliateRecord;
  onEdit:   (rec: AffiliateRecord) => void;
  onPayout: (rec: AffiliateRecord) => void;
}

export function AffiliateMobileCard({ record: rec, onEdit, onPayout }: Props) {
  const name       = getAffiliateDisplayName(rec);
  const hasPending = rec.pending_payout_eur > 0;

  return (
    <Card className="border-border/50 bg-card/60 backdrop-blur-md overflow-hidden">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <AppAvatar name={name} className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-bold truncate">{name}</p>
              <p className="text-[10px] text-muted-foreground truncate">{rec.creator_email}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <Badge
                  variant="outline"
                  className={cn("text-[9px] py-0 px-1.5 font-bold border", AFFILIATE_STATUS_COLORS[rec.status])}
                >
                  {AFFILIATE_STATUS_LABELS[rec.status]}
                </Badge>
                <code className="text-[9px] bg-muted px-1.5 py-0.5 rounded font-mono">
                  {rec.promo_code}
                </code>
                <span className="text-[10px] font-bold text-primary">{rec.commission_rate}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="mt-3 grid grid-cols-2 gap-3 pt-3 border-t border-dashed">
          <div>
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase font-bold mb-1">
              <MousePointerClick className="h-3 w-3" />
              Clics / Conv.
            </div>
            <p className="text-sm font-bold tabular-nums">
              {rec.total_clicks.toLocaleString("fr-FR")}
              <span className="text-muted-foreground font-normal"> / </span>
              <span className="text-emerald-500">{rec.total_conversions.toLocaleString("fr-FR")}</span>
            </p>
            <p className="text-[10px] text-muted-foreground">{rec.conversion_rate.toFixed(1)}% conv.</p>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end gap-1 text-[10px] text-muted-foreground uppercase font-bold mb-1">
              <TrendingUp className="h-3 w-3" />
              CA / À verser
            </div>
            <p className="text-sm font-bold tabular-nums">{rec.total_earned_eur.toLocaleString("fr-FR")}€</p>
            <p className={cn(
              "text-[10px] font-bold tabular-nums",
              hasPending ? "text-amber-500" : "text-muted-foreground"
            )}>
              {rec.pending_payout_eur.toLocaleString("fr-FR")}€ en attente
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-3 flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            onClick={() => onEdit(rec)}
          >
            <Edit2 className="h-3.5 w-3.5" />
            Éditer
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-8 gap-1.5 text-xs",
              hasPending
                ? "text-emerald-500 bg-emerald-500/5 hover:bg-emerald-500/10"
                : "text-muted-foreground opacity-50"
            )}
            onClick={() => hasPending && onPayout(rec)}
            disabled={!hasPending}
          >
            <Banknote className="h-3.5 w-3.5" />
            Payer {hasPending ? `${rec.pending_payout_eur.toLocaleString("fr-FR")}€` : ""}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

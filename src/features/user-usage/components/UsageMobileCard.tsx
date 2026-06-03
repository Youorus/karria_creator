"use client";

import {
  UsageRecord, SubscriptionPlan, FEATURE_CODE_LABELS,
  getPlanDisplayName, getPlanColor, isPlanFree,
} from "../types";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Gift, Calendar, Zap, RotateCcw } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import { cn } from "@/lib/utils";

interface UsageMobileCardProps {
  record: UsageRecord;
  plans: SubscriptionPlan[] | undefined;
  /** Active filter plan_code — used as display fallback when record.plan_code is null */
  activePlanCode?: string;
  onOfferCredits: (record: UsageRecord) => void;
  onResetUsage?: (record: UsageRecord) => void;
}

export function UsageMobileCard({
  record, plans, activePlanCode, onOfferCredits, onResetUsage,
}: UsageMobileCardProps) {
  const effectiveCode = record.plan_code ?? activePlanCode ?? null;
  const planName  = getPlanDisplayName(effectiveCode, plans);
  const planColor = getPlanColor(effectiveCode, plans);
  const isFree    = isPlanFree(effectiveCode, plans);

  const fullName    = [record.first_name, record.last_name].filter(Boolean).join(" ");
  const displayName = fullName || record.user_email || "—";
  const sat = record.saturation_rate ?? 0;

  const satColor = sat > 90 ? "text-rose-500" : sat > 50 ? "text-amber-500" : "text-emerald-500";
  const satBg    = sat > 90 ? "bg-rose-500" : sat > 50 ? "bg-amber-500" : "bg-emerald-500";

  return (
    <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-md">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <AppAvatar name={displayName} className="h-10 w-10 border-2 border-background shrink-0" />
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-sm font-bold truncate">{displayName}</span>
            {fullName && (
              <span className="text-[10px] text-muted-foreground truncate">{record.user_email}</span>
            )}
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              {/* Plan badge */}
              <span
                className="inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-wide"
                style={
                  isFree
                    ? undefined
                    : {
                        backgroundColor: `${planColor}18`,
                        color: planColor,
                        borderColor: `${planColor}50`,
                      }
                }
              >
                {planName}
              </span>
              {/* Feature badge */}
              <span className="text-[10px] font-bold text-primary uppercase truncate">
                {FEATURE_CODE_LABELS[record.feature_code] ?? record.feature_code ?? "—"}
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t border-dashed">
          {/* Saturation */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase font-bold">
              <Zap className="h-3 w-3" />
              Saturation
            </div>
            <div className="flex items-center gap-2">
              <span className={cn("text-sm font-black tabular-nums", satColor)}>
                {sat.toFixed(0)}%
              </span>
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={cn("h-full rounded-full", satBg)}
                  style={{ width: `${Math.min(sat, 100)}%` }}
                />
              </div>
            </div>
          </div>
          {/* Consommation */}
          <div className="space-y-1 text-right">
            <div className="text-[10px] text-muted-foreground uppercase font-bold">Usage</div>
            <div className="text-sm font-black tabular-nums">
              {record.used ?? 0}{" "}
              <span className="text-muted-foreground font-normal text-xs">/ {record.limit ?? "∞"}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {record.updated_at
              ? format(new Date(record.updated_at), "dd/MM HH:mm", { locale: fr })
              : "—"}
          </div>
          <div className="flex items-center gap-1.5">
            {onResetUsage && (
              <Button
                variant="ghost"
                size="sm"
                className="h-8 gap-1.5 text-muted-foreground hover:text-amber-500 hover:bg-amber-500/10"
                onClick={() => onResetUsage(record)}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 text-primary bg-primary/5 hover:bg-primary/10"
              onClick={() => onOfferCredits(record)}
            >
              <Gift className="h-3.5 w-3.5" />
              Offrir
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

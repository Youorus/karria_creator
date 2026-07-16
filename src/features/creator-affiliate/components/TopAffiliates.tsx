"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import {
  AffiliateRecord, AFFILIATE_STATUS_COLORS,
  AFFILIATE_STATUS_LABELS, getAffiliateDisplayName,
} from "../types";
import { cn } from "@/lib/utils";

const DEMO: AffiliateRecord[] = [
  { id:"1", creator_id:"1", creator_email:"sarah.j@example.com", first_name:"Sarah",  last_name:"J.",      promo_code:"SARAH10",  status:"ACTIVE", commission_rate:15, total_clicks:1842, total_conversions:231, conversion_rate:12.5, total_earned_eur:2310, pending_payout_eur:310, paid_payout_eur:2000, last_activity:"2026-06-03", created_at:"2025-01-01" },
  { id:"2", creator_id:"2", creator_email:"marc.l@example.com",  first_name:"Marc",   last_name:"L.",      promo_code:"MARCL15",  status:"ACTIVE", commission_rate:12, total_clicks:1540, total_conversions:187, conversion_rate:12.1, total_earned_eur:1870, pending_payout_eur:240, paid_payout_eur:1630, last_activity:"2026-06-02", created_at:"2025-01-01" },
  { id:"3", creator_id:"3", creator_email:"elena.d@example.com", first_name:"Elena",  last_name:"D.",      promo_code:"ELENAD",   status:"ACTIVE", commission_rate:10, total_clicks:1210, total_conversions:142, conversion_rate:11.7, total_earned_eur:1420, pending_payout_eur:180, paid_payout_eur:1240, last_activity:"2026-06-03", created_at:"2025-01-01" },
  { id:"4", creator_id:"4", creator_email:"jules.r@example.com", first_name:"Jules",  last_name:"R.",      promo_code:"JULESR",   status:"ACTIVE", commission_rate:10, total_clicks:980,  total_conversions:112, conversion_rate:11.4, total_earned_eur:1120, pending_payout_eur:150, paid_payout_eur:970,  last_activity:"2026-06-01", created_at:"2025-01-01" },
  { id:"5", creator_id:"5", creator_email:"ines.m@example.com",  first_name:"Inès",   last_name:"M.",      promo_code:"INESM",    status:"PENDING", commission_rate:8, total_clicks:640,  total_conversions:72, conversion_rate:11.2, total_earned_eur:720,  pending_payout_eur:90,  paid_payout_eur:630,  last_activity:"2026-05-31", created_at:"2025-01-01" },
];

const RANK_STYLES = [
  "text-amber-400 bg-amber-400/10",
  "text-slate-400 bg-slate-400/10",
  "text-orange-600 bg-orange-600/10",
];

interface Props {
  affiliates: AffiliateRecord[] | undefined;
  isLoading: boolean;
}

export function TopAffiliates({ affiliates, isLoading }: Props) {
  const data = affiliates?.length ? affiliates : DEMO;

  return (
    <Card className="border-border/50 bg-card/60 backdrop-blur-md">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-amber-400" />
          <CardTitle className="text-base font-bold">Top Affiliés</CardTitle>
          <InfoTooltip
            content="Classement des créateurs ayant généré le plus de conversions sur la période. Récompensez-les en priorité et analysez leurs méthodes pour les partager avec les affiliés moins performants."
            side="right"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {isLoading ? (
            [...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 animate-pulse">
                <div className="h-8 w-8 rounded-full bg-muted" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 w-32 rounded bg-muted" />
                  <div className="h-2.5 w-20 rounded bg-muted" />
                </div>
              </div>
            ))
          ) : (
            data.slice(0, 5).map((aff, i) => {
              const name = getAffiliateDisplayName(aff);
              return (
                <motion.div
                  key={aff.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-center justify-between gap-3 rounded-lg p-2 hover:bg-accent/40 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Rank badge */}
                    <div className={cn(
                      "h-7 w-7 rounded-full text-[11px] font-black flex items-center justify-center shrink-0",
                      i < 3 ? RANK_STYLES[i] : "bg-muted text-muted-foreground"
                    )}>
                      {i + 1}
                    </div>
                    <AppAvatar name={name} className="h-9 w-9 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate max-w-[130px] sm:max-w-none">{name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <code className="text-[9px] bg-muted px-1.5 py-0.5 rounded font-mono">
                          {aff.promo_code}
                        </code>
                        <Badge
                          variant="outline"
                          className={cn("text-[9px] py-0 px-1 border", AFFILIATE_STATUS_COLORS[aff.status])}
                        >
                          {AFFILIATE_STATUS_LABELS[aff.status]}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-black text-emerald-500 tabular-nums">
                      {aff.total_earned_eur.toLocaleString("fr-FR")}€
                    </p>
                    <p className="text-[10px] text-muted-foreground tabular-nums">
                      {aff.total_conversions} conv.
                    </p>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}

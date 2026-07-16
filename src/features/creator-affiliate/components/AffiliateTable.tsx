"use client";

import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/shared/components/ui/table";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Edit2, Banknote } from "lucide-react";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import {
  AffiliateRecord, AFFILIATE_STATUS_COLORS, AFFILIATE_STATUS_LABELS,
  getAffiliateDisplayName,
} from "../types";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { cn } from "@/lib/utils";

interface Props {
  records: AffiliateRecord[];
  isLoading: boolean;
  onEdit:   (record: AffiliateRecord) => void;
  onPayout: (record: AffiliateRecord) => void;
}

export function AffiliateTable({ records, isLoading, onEdit, onPayout }: Props) {
  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <Table className="min-w-[920px]">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Créateur</TableHead>
              <TableHead>
                <div className="flex items-center gap-1.5">
                  Code Promo
                  <InfoTooltip content="Code unique utilisé par ce créateur pour tracker ses conversions. Chaque utilisation de ce code = 1 clic comptabilisé dans les stats." side="top" />
                </div>
              </TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>
                <div className="flex items-center gap-1.5">
                  Commission
                  <InfoTooltip content="Pourcentage du montant de chaque conversion reversé au créateur. Ex : 10% sur un abonnement à 29€ = 2.90€/conversion." side="top" />
                </div>
              </TableHead>
              <TableHead className="text-right">
                <div className="flex items-center justify-end gap-1.5">
                  Clics / Conv.
                  <InfoTooltip content="Clics totaux → Conversions. Le taux = conv/clics × 100." side="top" />
                </div>
              </TableHead>
              <TableHead className="text-right">
                <div className="flex items-center justify-end gap-1.5">
                  CA Généré
                  <InfoTooltip content="Total des commissions gagnées par cet affilié depuis son inscription." side="top" />
                </div>
              </TableHead>
              <TableHead className="text-right">
                <div className="flex items-center justify-end gap-1.5">
                  À Verser
                  <InfoTooltip content="Commissions accumulées non encore versées. Traitez le paiement via le bouton ci-contre." side="top" />
                </div>
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              [...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={8} className="h-14 animate-pulse bg-muted/20" />
                </TableRow>
              ))
            ) : records.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                  Aucun affilié pour ces critères.
                </TableCell>
              </TableRow>
            ) : (
              records.map((rec) => {
                const name = getAffiliateDisplayName(rec);
                const hasPending = rec.pending_payout_eur > 0;
                return (
                  <TableRow key={rec.id} className="group hover:bg-muted/20 transition-colors">
                    {/* Creator */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <AppAvatar name={name} className="h-8 w-8 shrink-0" />
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-semibold truncate max-w-[160px]">{name}</span>
                          <span className="text-[10px] text-muted-foreground truncate max-w-[160px]">
                            {rec.creator_email}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Promo code */}
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-0.5 rounded font-mono font-bold">
                        {rec.promo_code}
                      </code>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn("text-[10px] font-bold border", AFFILIATE_STATUS_COLORS[rec.status])}
                      >
                        {AFFILIATE_STATUS_LABELS[rec.status]}
                      </Badge>
                    </TableCell>

                    {/* Commission rate */}
                    <TableCell>
                      <span className="text-sm font-bold tabular-nums text-primary">
                        {rec.commission_rate}%
                      </span>
                    </TableCell>

                    {/* Clicks / Conversions */}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1 text-sm">
                        <span className="font-mono">{rec.total_clicks.toLocaleString("fr-FR")}</span>
                        <span className="text-muted-foreground text-xs">/</span>
                        <span className="font-bold font-mono text-emerald-500">
                          {rec.total_conversions.toLocaleString("fr-FR")}
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground text-right">
                        {rec.conversion_rate.toFixed(1)}%
                      </p>
                    </TableCell>

                    {/* Total earned */}
                    <TableCell className="text-right">
                      <span className="font-bold font-mono text-sm">
                        {rec.total_earned_eur.toLocaleString("fr-FR")}€
                      </span>
                    </TableCell>

                    {/* Pending payout */}
                    <TableCell className="text-right">
                      <span className={cn(
                        "font-bold font-mono text-sm",
                        hasPending ? "text-amber-500" : "text-muted-foreground"
                      )}>
                        {rec.pending_payout_eur.toLocaleString("fr-FR")}€
                      </span>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 gap-1.5 text-muted-foreground hover:text-foreground text-xs"
                          onClick={() => onEdit(rec)}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          <span className="hidden lg:inline">Éditer</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className={cn(
                            "h-8 gap-1.5 text-xs",
                            hasPending
                              ? "text-emerald-500 hover:bg-emerald-500/10"
                              : "text-muted-foreground opacity-50 cursor-not-allowed"
                          )}
                          onClick={() => hasPending && onPayout(rec)}
                          disabled={!hasPending}
                        >
                          <Banknote className="h-3.5 w-3.5" />
                          <span className="hidden lg:inline">Payer</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

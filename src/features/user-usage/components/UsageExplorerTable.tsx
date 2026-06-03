"use client";

import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/shared/components/ui/table";
import { Button } from "@/shared/components/ui/button";
import { Gift, RotateCcw } from "lucide-react";
import {
  UsageRecord, SubscriptionPlan, FEATURE_CODE_LABELS,
  getPlanDisplayName, getPlanColor, isPlanFree,
} from "../types";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import { cn } from "@/lib/utils";

interface UsageExplorerTableProps {
  records: UsageRecord[];
  plans: SubscriptionPlan[] | undefined;
  /** Plan code currently active in the filter — used as fallback when record.plan_code is null */
  activePlanCode?: string;
  onOfferCredits: (record: UsageRecord) => void;
  onResetUsage?: (record: UsageRecord) => void;
  isLoading: boolean;
}

export function UsageExplorerTable({
  records, plans, activePlanCode, onOfferCredits, onResetUsage, isLoading,
}: UsageExplorerTableProps) {
  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <Table className="min-w-[900px]">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Utilisateur</TableHead>
              <TableHead>
                <div className="flex items-center gap-1.5">
                  Abonnement
                  <InfoTooltip
                    content="Forfait actif de l'utilisateur. Si 'plan_code' n'est pas retourné par le backend pour certains records, le forfait du filtre actif est utilisé comme fallback d'affichage."
                    side="top"
                  />
                </div>
              </TableHead>
              <TableHead>
                <div className="flex items-center gap-1.5">
                  Fonctionnalité
                  <InfoTooltip content="Service IA spécifique consommé par cet utilisateur." side="top" />
                </div>
              </TableHead>
              <TableHead>
                <div className="flex items-center gap-1.5">
                  Utilisation
                  <InfoTooltip content="Crédits consommés sur le quota mensuel. Rouge = dépassement imminent." side="top" />
                </div>
              </TableHead>
              <TableHead>Saturation</TableHead>
              <TableHead>Mise à jour</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              [...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={7} className="h-14 animate-pulse bg-muted/20" />
                </TableRow>
              ))
            ) : records.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  Aucun enregistrement pour ces critères.
                </TableCell>
              </TableRow>
            ) : (
              records.map((record) => {
                // ── Resolve effective plan code ─────────────────────────────
                // record.plan_code can be null even when filtering by plan —
                // use the active filter as fallback so the display stays coherent.
                const effectiveCode = record.plan_code ?? activePlanCode ?? null;

                const planName  = getPlanDisplayName(effectiveCode, plans);
                const planColor = getPlanColor(effectiveCode, plans);
                const isFree    = isPlanFree(effectiveCode, plans);

                const fullName = [record.first_name, record.last_name]
                  .filter(Boolean).join(" ");
                const displayName = fullName || record.user_email || "—";

                const sat = record.saturation_rate ?? 0;
                const satColor =
                  sat > 90 ? "text-rose-500"
                  : sat > 50 ? "text-amber-500"
                  : "text-emerald-500";
                const satBg =
                  sat > 90
                    ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]"
                    : sat > 50
                    ? "bg-amber-500"
                    : "bg-emerald-500";

                return (
                  <TableRow key={record.id} className="group hover:bg-muted/20 transition-colors">
                    {/* User */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <AppAvatar name={displayName} className="h-8 w-8 shrink-0" />
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-semibold truncate max-w-[180px]">
                            {displayName}
                          </span>
                          {fullName && (
                            <span className="text-[10px] text-muted-foreground truncate max-w-[180px]">
                              {record.user_email}
                            </span>
                          )}
                        </div>
                      </div>
                    </TableCell>

                    {/* Plan badge — color from DB */}
                    <TableCell>
                      <span
                        className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wide"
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
                    </TableCell>

                    {/* Feature */}
                    <TableCell className="text-sm font-medium">
                      {FEATURE_CODE_LABELS[record.feature_code] ?? record.feature_code ?? "—"}
                    </TableCell>

                    {/* Usage */}
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold tabular-nums">{record.used ?? 0}</span>
                        <span className="text-[10px] text-muted-foreground">/ {record.limit ?? "∞"}</span>
                      </div>
                    </TableCell>

                    {/* Saturation bar */}
                    <TableCell>
                      <div className="flex flex-col gap-1 w-28">
                        <span className={cn("text-[11px] font-black tabular-nums", satColor)}>
                          {sat.toFixed(1)}%
                        </span>
                        <div className="h-1.5 w-full bg-muted/50 rounded-full overflow-hidden">
                          <div
                            className={cn("h-full rounded-full transition-all duration-500", satBg)}
                            style={{ width: `${Math.min(sat, 100)}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>

                    {/* Date */}
                    <TableCell className="text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                      {record.updated_at
                        ? format(new Date(record.updated_at), "dd/MM/yy HH:mm", { locale: fr })
                        : "—"}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 gap-1.5 text-primary hover:bg-primary/10 text-xs font-bold"
                          onClick={() => onOfferCredits(record)}
                        >
                          <Gift className="h-3.5 w-3.5" />
                          <span className="hidden lg:inline">Offrir</span>
                        </Button>
                        {onResetUsage && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 gap-1.5 text-muted-foreground hover:text-amber-500 hover:bg-amber-500/10 text-xs"
                            onClick={() => onResetUsage(record)}
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span className="hidden lg:inline">Reset</span>
                          </Button>
                        )}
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

"use client";

import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Check, Crown, Zap } from "lucide-react";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { SubscriptionPlan, FEATURE_CODE_LABELS, getPlanColor } from "../types";
import { cn } from "@/lib/utils";

interface PlansTabProps {
  plans: SubscriptionPlan[] | undefined;
  isLoading: boolean;
  tierDistribution?: Record<string, number>;
}

export function PlansTab({ plans, isLoading, tierDistribution }: PlansTabProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-80 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!plans?.length) {
    return (
      <div className="flex flex-col items-center justify-center h-48 border border-dashed rounded-xl text-muted-foreground gap-2">
        <Crown className="h-8 w-8 opacity-30" />
        <p className="text-sm">Aucun forfait configuré en base de données.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold">
          {plans.length} forfait{plans.length > 1 ? "s" : ""} configuré{plans.length > 1 ? "s" : ""}
        </h2>
        <InfoTooltip
          content="Ces forfaits sont lus directement depuis la base de données. Chaque forfait définit les quotas mensuels accordés à ses abonnés pour chaque fonctionnalité IA."
          side="right"
        />
        <Badge variant="secondary" className="text-[10px] ml-1">
          Source : DB
        </Badge>
      </div>

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {plans.map((plan, idx) => {
          const isFree      = plan.price_eur === 0;
          const color       = getPlanColor(plan.code, plans);
          const subscribers = tierDistribution?.[plan.code] ?? null;
          const featureEntries = Object.entries(plan.features ?? {});

          return (
            <Card
              key={plan.id}
              className={cn(
                "relative overflow-hidden border transition-all hover:shadow-md hover:-translate-y-0.5",
                !plan.is_active && "opacity-60"
              )}
              style={{ borderColor: `${color}40` }}
            >
              {/* Color accent top bar */}
              <div className="h-1 w-full" style={{ backgroundColor: color }} />

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <CardTitle className="text-base font-black truncate">
                        {plan.name}
                      </CardTitle>
                      {!plan.is_active && (
                        <Badge variant="secondary" className="text-[10px] shrink-0">
                          Inactif
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                      code: {plan.code}
                    </CardDescription>
                  </div>

                  <div className="shrink-0 text-right">
                    {isFree ? (
                      <Badge className="bg-muted text-muted-foreground border-border text-xs">
                        Gratuit
                      </Badge>
                    ) : (
                      <div>
                        <p className="text-xl font-black tabular-nums" style={{ color }}>
                          {plan.price_eur}€
                        </p>
                        <p className="text-[10px] text-muted-foreground">/mois</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Subscriber count if available */}
                {subscribers !== null && (
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {subscribers.toLocaleString("fr-FR")} abonné{subscribers > 1 ? "s" : ""}
                    </span>
                    <InfoTooltip
                      content={`Nombre d'utilisateurs actuellement sur le forfait "${plan.name}". Données issues de tier_distribution dans l'overview analytics.`}
                      side="right"
                    />
                  </div>
                )}
              </CardHeader>

              <CardContent className="space-y-2">
                {/* Feature limits */}
                {featureEntries.length === 0 ? (
                  <p className="text-xs text-muted-foreground italic">Aucune feature configurée.</p>
                ) : (
                  featureEntries.map(([featureCode, limit]) => (
                    <div
                      key={featureCode}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Check
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color }}
                        />
                        <span className="text-xs text-muted-foreground truncate">
                          {FEATURE_CODE_LABELS[featureCode] ?? featureCode}
                        </span>
                      </div>
                      <span className="text-xs font-bold tabular-nums shrink-0 ml-2">
                        {limit === -1 ? (
                          <span style={{ color }}>∞</span>
                        ) : (
                          limit.toLocaleString("fr-FR")
                        )}
                        <span className="font-normal text-muted-foreground ml-0.5">/mois</span>
                      </span>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

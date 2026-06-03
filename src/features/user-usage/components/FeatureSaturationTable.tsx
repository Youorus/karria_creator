"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { UserUsageAnalytics, FEATURE_CODE_LABELS } from "../types";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { motion } from "framer-motion";

interface FeatureSaturationTableProps {
  features: UserUsageAnalytics["feature_stats"] | undefined;
  isLoading: boolean;
}

export function FeatureSaturationTable({ features, isLoading }: FeatureSaturationTableProps) {
  return (
    <Card className="border-border/50 bg-card/60 backdrop-blur-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <CardTitle className="text-base font-bold">Matrice de Saturation</CardTitle>
          <InfoTooltip content="Représente le taux de remplissage moyen des quotas par fonctionnalité. Une saturation > 80% (ambre/rose) indique une fonctionnalité indispensable dont les limites pourraient être monétisées davantage. Si une feature est sous-utilisée (< 10%), évaluez sa visibilité ou son utilité réelle." />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {isLoading ? (
             Array.from({ length: 5 }).map((_, i) => (
               <div key={i} className="space-y-2 animate-pulse">
                 <div className="h-3 w-24 bg-muted rounded"></div>
                 <div className="h-2 w-full bg-muted rounded"></div>
               </div>
             ))
          ) : (
            features?.map((f) => (
              <div key={f.feature_code} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    {FEATURE_CODE_LABELS[f.feature_code] || f.feature_code}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{(f.total_volume || 0).toLocaleString()} req.</span>
                    <span className={`font-black ${(f.saturation_pct || 0) > 80 ? 'text-rose-500' : (f.saturation_pct || 0) > 50 ? 'text-amber-500' : 'text-emerald-500'}`}>
                      {f.saturation_pct || 0}%
                    </span>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${f.saturation_pct}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      f.saturation_pct > 80 ? 'bg-rose-500' : 
                      f.saturation_pct > 50 ? 'bg-amber-500' : 
                      'bg-emerald-500'
                    }`}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}

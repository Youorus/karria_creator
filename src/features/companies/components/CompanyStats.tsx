"use client";

import { Building2, Activity, ShieldCheck, RefreshCw } from "lucide-react";
import { MetricCard } from "@/shared/components/cards/MetricCard";
import { CompanyAnalyticsOverview } from "../types";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { motion } from "framer-motion";

interface CompanyStatsProps {
  analytics: CompanyAnalyticsOverview | undefined;
  isLoading: boolean;
}

const DEMO_ANALYTICS: CompanyAnalyticsOverview = {
  total_companies: 1240,
  with_logo_pct: 85,
  with_website_pct: 92,
  new_last_30_days: 45,
  updated_last_7_days: 12,
};

export function CompanyStats({ analytics, isLoading }: CompanyStatsProps) {
  const data = analytics ?? DEMO_ANALYTICS;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
      <MetricCard
        title="Total Entreprises"
        value={isLoading ? "..." : data.total_companies.toLocaleString()}
        icon={Building2}
        colorPreset="primary"
        description="Volume global en base"
      />
      
      <div className="md:col-span-1">
        <MetricCard
          title="Santé Référentiel"
          value={isLoading ? "..." : `${data.with_logo_pct}%`}
          icon={ShieldCheck}
          colorPreset="emerald"
          description={`${data.with_website_pct}% avec site web`}
        />
        <div className="mt-2 space-y-1.5 px-1">
          <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-wider font-bold">
            <span>Qualité Data</span>
            <span>{data.with_logo_pct}%</span>
          </div>
          <div className="h-1 bg-emerald-500/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${data.with_logo_pct}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      <MetricCard
        title="Nouveaux Recruteurs"
        value={isLoading ? "..." : `+${data.new_last_30_days}`}
        icon={Activity}
        colorPreset="cyan"
        description="Derniers 30 jours"
      />

      <MetricCard
        title="Mises à jour"
        value={isLoading ? "..." : data.updated_last_7_days}
        icon={RefreshCw}
        colorPreset="violet"
        description="Cette semaine"
      />
    </div>
  );
}

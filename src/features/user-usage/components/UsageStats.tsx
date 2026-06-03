"use client";

import { Activity, Users, Zap, AlertTriangle } from "lucide-react";
import { UserUsageAnalytics } from "../types";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { cn } from "@/lib/utils";

interface UsageStatsProps {
  analytics: UserUsageAnalytics | undefined;
  isLoading: boolean;
}

const DEMO: UserUsageAnalytics = {
  total_requests: 84200,
  active_users_count: 1240,
  avg_saturation: 42,
  critical_quotas_count: 12,
  top_consumers: [],
  tier_distribution: { free: 850, premium: 390 },
  feature_stats: [],
  daily_trend: [],
};

interface StatItem {
  title: string;
  value: string;
  icon: React.ElementType;
  colorPreset: "violet" | "cyan" | "amber" | "rose";
  tooltip: string;
  alertValue?: boolean;
}

export function UsageStats({ analytics, isLoading }: UsageStatsProps) {
  const d = analytics ?? DEMO;

  const stats: StatItem[] = [
    {
      title: "Volume Requêtes",
      value: isLoading ? "—" : (d.total_requests || 0).toLocaleString("fr-FR"),
      icon: Activity,
      colorPreset: "violet",
      tooltip: "Cumul de toutes les actions IA effectuées par les utilisateurs. Un pic soudain peut indiquer une campagne virale ou une tentative d'abus. Croisez avec les coûts FinOps si le volume dépasse 100k.",
    },
    {
      title: "Utilisateurs Actifs",
      value: isLoading ? "—" : (d.active_users_count || 0).toLocaleString("fr-FR"),
      icon: Users,
      colorPreset: "cyan",
      tooltip: "Nombre d'utilisateurs distincts ayant consommé au moins un crédit sur la période. Comparez avec le total inscrit pour mesurer le taux d'activation réel.",
    },
    {
      title: "Saturation Moyenne",
      value: isLoading ? "—" : `${d.avg_saturation || 0}%`,
      icon: Zap,
      colorPreset: "amber",
      tooltip: "Taux moyen d'utilisation des quotas. Au-dessus de 70% : fort signal pour promouvoir l'upgrade Premium. En-dessous de 20% : les limites sont peut-être trop généreuses.",
    },
    {
      title: "Alertes Quotas",
      value: isLoading ? "—" : (d.critical_quotas_count || 0).toString(),
      icon: AlertTriangle,
      colorPreset: "rose",
      tooltip: "Utilisateurs ayant consommé +90% de leur quota mensuel. Risque de coupure de service imminente. Envoyez une notification ou proposez une extension de crédits.",
      alertValue: (d.critical_quotas_count || 0) > 0,
    },
  ];

  const colorMap: Record<string, string> = {
    violet: "bg-violet-500/10 text-violet-500",
    cyan:   "bg-cyan-500/10 text-cyan-500",
    amber:  "bg-amber-500/10 text-amber-500",
    rose:   "bg-rose-500/10 text-rose-500",
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
      {stats.map(({ title, value, icon: Icon, colorPreset, tooltip, alertValue }) => (
        <div
          key={title}
          className={cn(
            "rounded-xl border border-border/50 bg-card/60 backdrop-blur-md shadow-sm p-3 sm:p-4",
            "hover:shadow-md transition-all hover:-translate-y-0.5",
            alertValue && "border-rose-500/30 bg-rose-500/5"
          )}
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-1 min-w-0">
              <p className="text-[10px] sm:text-xs font-medium text-muted-foreground truncate">{title}</p>
              <InfoTooltip content={tooltip} side="top" />
            </div>
            <div className={cn("p-1 sm:p-1.5 rounded-lg shrink-0 ml-1", colorMap[colorPreset])}>
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <p className={cn(
            "text-xl sm:text-2xl font-black tabular-nums",
            alertValue ? "text-rose-500" : "text-foreground"
          )}>
            {value}
          </p>
        </div>
      ))}
    </div>
  );
}

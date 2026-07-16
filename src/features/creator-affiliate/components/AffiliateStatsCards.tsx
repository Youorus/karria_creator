"use client";

import { Users, TrendingUp, MousePointerClick, CircleDollarSign, Clock, Banknote } from "lucide-react";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { AffiliateOverview } from "../types";
import { cn } from "@/lib/utils";

interface Props {
  overview: AffiliateOverview | undefined;
  isLoading: boolean;
}

const DEMO: AffiliateOverview = {
  total_affiliates: 124,
  active_affiliates: 89,
  total_clicks: 14_302,
  total_conversions: 1_847,
  avg_conversion_rate: 12.9,
  total_commission_eur: 9_240,
  pending_payout_eur: 1_380,
  paid_payout_eur: 7_860,
  daily_trend: [],
};

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
  tooltip: string;
  sub?: string;
  alert?: boolean;
}

function StatCard({ title, value, icon: Icon, color, tooltip, sub, alert }: StatCardProps) {
  const colors: Record<string, string> = {
    emerald:  "bg-emerald-500/10 text-emerald-500",
    cyan:     "bg-cyan-500/10 text-cyan-500",
    primary:  "bg-primary/10 text-primary",
    violet:   "bg-violet-500/10 text-violet-500",
    amber:    "bg-amber-500/10 text-amber-500",
    rose:     "bg-rose-500/10 text-rose-500",
  };
  return (
    <div className={cn(
      "rounded-xl border border-border/50 bg-card/60 backdrop-blur-md shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 p-3 sm:p-4",
      alert && "border-amber-500/30 bg-amber-500/5"
    )}>
      <div className="flex items-start justify-between mb-2 sm:mb-3">
        <div className="flex items-center gap-1 min-w-0">
          <p className="text-[10px] sm:text-xs font-medium text-muted-foreground truncate">{title}</p>
          <InfoTooltip content={tooltip} side="top" />
        </div>
        <div className={cn("p-1 sm:p-1.5 rounded-lg shrink-0 ml-1", colors[color])}>
          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </div>
      </div>
      <p className={cn(
        "text-xl sm:text-2xl font-black tabular-nums",
        alert ? "text-amber-500" : "text-foreground"
      )}>
        {value}
      </p>
      {sub && <p className="text-[10px] text-muted-foreground mt-1">{sub}</p>}
    </div>
  );
}

export function AffiliateStatsCards({ overview, isLoading }: Props) {
  const d = overview ?? DEMO;

  const cards: StatCardProps[] = [
    {
      title: "Total Affiliés",
      value: isLoading ? "—" : d.total_affiliates.toLocaleString("fr-FR"),
      icon: Users,
      color: "primary",
      sub: `${d.active_affiliates} actifs`,
      tooltip: "Nombre total de créateurs inscrits au programme d'affiliation. Les 'actifs' ont généré au moins un clic au cours des 30 derniers jours.",
    },
    {
      title: "Clics Totaux",
      value: isLoading ? "—" : d.total_clicks.toLocaleString("fr-FR"),
      icon: MousePointerClick,
      color: "cyan",
      tooltip: "Nombre de fois que des liens ou codes promo d'affiliés ont été utilisés. Un clic = un visiteur qui a suivi le lien d'affiliation d'un créateur.",
    },
    {
      title: "Conversions",
      value: isLoading ? "—" : d.total_conversions.toLocaleString("fr-FR"),
      icon: TrendingUp,
      color: "emerald",
      sub: `Taux moy. ${d.avg_conversion_rate.toFixed(1)}%`,
      tooltip: "Nombre d'inscriptions ou d'achats générés via des affiliés. Le taux de conversion = conversions / clics × 100. Au-dessus de 10% : programme très performant.",
    },
    {
      title: "CA Généré",
      value: isLoading ? "—" : `${d.total_commission_eur.toLocaleString("fr-FR")}€`,
      icon: CircleDollarSign,
      color: "violet",
      tooltip: "Valeur totale des commissions générées par tous les affiliés depuis le début du programme. Inclut les montants versés et en attente.",
    },
    {
      title: "Commissions Dues",
      value: isLoading ? "—" : `${d.pending_payout_eur.toLocaleString("fr-FR")}€`,
      icon: Clock,
      color: "amber",
      alert: d.pending_payout_eur > 500,
      tooltip: "Commissions accumulées non encore versées aux affiliés. Au-dessus de 500€ : traitez les paiements pour éviter les tensions avec vos créateurs.",
    },
    {
      title: "Déjà Versé",
      value: isLoading ? "—" : `${d.paid_payout_eur.toLocaleString("fr-FR")}€`,
      icon: Banknote,
      color: "emerald",
      tooltip: "Total des paiements déjà effectués aux affiliés. Indicateur de la santé et de la maturité du programme d'affiliation.",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
      {cards.map((c) => (
        <StatCard key={c.title} {...c} />
      ))}
    </div>
  );
}

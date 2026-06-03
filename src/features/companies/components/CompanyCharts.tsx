"use client";

import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Globe, ImageIcon } from "lucide-react";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { CompanyAnalyticsOverview } from "../types";

// ─── Demo data ────────────────────────────────────────────────────────────────
const DEMO_MONTHLY = [
  { month: "Juil", count: 28 },
  { month: "Août", count: 19 },
  { month: "Sep",  count: 34 },
  { month: "Oct",  count: 42 },
  { month: "Nov",  count: 31 },
  { month: "Déc",  count: 25 },
  { month: "Jan",  count: 38 },
  { month: "Fév",  count: 47 },
  { month: "Mar",  count: 55 },
  { month: "Avr",  count: 61 },
  { month: "Mai",  count: 49 },
  { month: "Juin", count: 45 },
];

const TOOLTIP_STYLE = {
  backgroundColor: "hsl(var(--card))",
  borderRadius: "12px",
  border: "1px solid hsl(var(--border))",
  boxShadow: "0 10px 20px -5px rgba(0,0,0,0.3)",
  fontSize: "12px",
};

interface CompanyChartsProps {
  analytics: CompanyAnalyticsOverview | undefined;
  isLoading: boolean;
}

export function CompanyCharts({ analytics, isLoading }: CompanyChartsProps) {
  const monthlyData = analytics?.monthly_registrations ?? DEMO_MONTHLY;

  // Data quality breakdown for the donut
  const withLogo    = analytics?.with_logo_pct    ?? 85;
  const withWebsite = analytics?.with_website_pct ?? 92;
  const withBoth    = Math.round((withLogo + withWebsite) / 2 * 0.85); // approximation
  const incomplete  = 100 - Math.round((withLogo + withWebsite) / 2);

  const qualityData = [
    { name: "Logo + Site web", value: withBoth,   color: "hsl(160 84% 39%)" },
    { name: "Logo seulement",  value: Math.max(0, withLogo - withBoth),    color: "hsl(210 100% 50%)" },
    { name: "Site seulement",  value: Math.max(0, withWebsite - withBoth), color: "hsl(262 83% 58%)" },
    { name: "Incomplet",       value: Math.max(0, incomplete),             color: "hsl(0 84% 60%)" },
  ].filter(d => d.value > 0);

  // Status distribution
  const total    = analytics?.total_companies ?? 1240;
  const active   = analytics?.status_distribution?.active   ?? Math.round(total * 0.87);
  const inactive = analytics?.status_distribution?.inactive ?? (total - active);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {[...Array(2)].map((_, i) => (
          <div key={i} className={`${i === 0 ? "lg:col-span-2" : ""} h-[320px] rounded-xl bg-muted/30 animate-pulse`} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">

      {/* Row 1: growth chart + data quality */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">

        {/* Monthly registrations bar chart */}
        <Card className="lg:col-span-2 border-border/50 bg-card/60 backdrop-blur-md">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm sm:text-base">Inscriptions Mensuelles</CardTitle>
                  <InfoTooltip
                    content="Nombre de nouvelles entreprises ajoutées au référentiel chaque mois. Une tendance haussière valide la stratégie d'acquisition partenaires. Un creux peut révéler un problème d'onboarding ou une pause commerciale."
                    side="right"
                  />
                </div>
                <CardDescription className="text-xs mt-0.5">Nouvelles entreprises / mois sur 12 mois.</CardDescription>
              </div>
              <Badge className="shrink-0 bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px]">
                <TrendingUp className="h-3 w-3 mr-1" />
                +{analytics?.new_last_30_days ?? 45} ce mois
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="min-w-[360px] sm:min-w-0 h-[240px] sm:h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData} margin={{ right: 4 }}>
                    <defs>
                      <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1} />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.07} />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                      width={28}
                    />
                    <Tooltip
                      contentStyle={TOOLTIP_STYLE}
                      formatter={(v: number) => [`${v} entreprises`, "Nouvelles"]}
                    />
                    <Bar dataKey="count" fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data quality donut */}
        <Card className="border-border/50 bg-card/60 backdrop-blur-md">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <CardTitle className="text-sm sm:text-base">Qualité du Référentiel</CardTitle>
              <InfoTooltip
                content="Répartition des fiches entreprises selon leur niveau de complétude. Visez 90%+ de fiches complètes pour maximiser la confiance et le taux de conversion des offres."
                side="left"
              />
            </div>
            <CardDescription className="text-xs">Taux de complétude des données.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[160px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={qualityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={68}
                    dataKey="value"
                    paddingAngle={2}
                    strokeWidth={0}
                  >
                    {qualityData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    formatter={(v: number) => [`${v}%`]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {qualityData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-semibold tabular-nums">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: stat bars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatBar
          label="Fiches avec logo"
          value={withLogo}
          icon={<ImageIcon className="h-4 w-4" />}
          color="text-primary"
          barColor="bg-primary"
          tooltip="Proportion d'entreprises ayant un logo valide. Sans logo, la fiche est moins cliquée. Objectif : > 90%."
        />
        <StatBar
          label="Fiches avec site web"
          value={withWebsite}
          icon={<Globe className="h-4 w-4" />}
          color="text-cyan-500"
          barColor="bg-cyan-500"
          tooltip="Proportion d'entreprises avec un lien de site web vérifié. Un site web augmente la crédibilité de 40% auprès des candidats."
        />
        <StatBar
          label="Entreprises actives"
          value={total > 0 ? Math.round((active / total) * 100) : 0}
          icon={<ShieldCheck className="h-4 w-4" />}
          color="text-emerald-500"
          barColor="bg-emerald-500"
          tooltip={`${active.toLocaleString("fr-FR")} actives / ${total.toLocaleString("fr-FR")} total. Les entreprises inactives sont masquées des résultats de matching.`}
        />
      </div>
    </div>
  );
}

// ─── Internal StatBar ─────────────────────────────────────────────────────────
function StatBar({
  label, value, icon, color, barColor, tooltip,
}: {
  label: string; value: number; icon: React.ReactNode;
  color: string; barColor: string; tooltip: string;
}) {
  return (
    <Card className="border-border/50 bg-card/60 backdrop-blur-md p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={color}>{icon}</span>
          <span className="text-xs font-medium text-muted-foreground">{label}</span>
          <InfoTooltip content={tooltip} side="top" />
        </div>
        <span className={`text-lg font-black tabular-nums ${color}`}>{value}%</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </Card>
  );
}

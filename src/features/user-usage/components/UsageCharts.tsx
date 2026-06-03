"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { UserUsageAnalytics, SubscriptionPlan, getPlanDisplayName, getPlanColor } from "../types";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from "recharts";
import { motion } from "framer-motion";

interface UsageChartsProps {
  analytics: UserUsageAnalytics | undefined;
  plans: SubscriptionPlan[] | undefined;
  isLoading: boolean;
}

export function UsageCharts({ analytics, plans, isLoading }: UsageChartsProps) {
  if (isLoading || !analytics) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[380px] rounded-xl bg-muted/30 animate-pulse" />
        <div className="h-[380px] rounded-xl bg-muted/30 animate-pulse" />
      </div>
    );
  }

  // Pie data: resolve plan names and colors from the API plans array — no hardcoded codes
  const pieData = Object.entries(analytics.tier_distribution).map(([code, count]) => ({
    name:  getPlanDisplayName(code, plans),
    value: count,
    color: getPlanColor(code, plans),
    code,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Daily Trend Chart */}
      <Card className="lg:col-span-2 border-border/50 bg-card/60 backdrop-blur-md">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base font-bold">Activité Temporelle</CardTitle>
            <InfoTooltip content="Représente l'évolution quotidienne du nombre de requêtes sur les 30 derniers jours. Les pics correspondent généralement aux lancements de fonctionnalités ou campagnes mail. Si la tendance est décroissante, analysez le churn utilisateur." />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="min-w-[440px] sm:min-w-0 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.daily_trend}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.07} />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} 
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      borderRadius: "12px",
                      border: "1px solid hsl(var(--border))",
                      boxShadow: "0 10px 20px -5px rgba(0,0,0,0.3)",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="hsl(var(--primary))"
                    fillOpacity={1}
                    fill="url(#colorUsage)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dynamic Tier Distribution Pie */}
      <Card className="border-border/50 bg-card/60 backdrop-blur-md">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base font-bold">Distribution Tiers</CardTitle>
            <InfoTooltip content="Représente la répartition entre les différents types de forfaits en base. Un ratio Premium > 15% indique une bonne santé commerciale. Surveillez le passage des utilisateurs Free vers les forfaits payants après les campagnes de réengagement." />
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderRadius: "12px",
                    border: "1px solid hsl(var(--border))",
                    boxShadow: "0 10px 20px -5px rgba(0,0,0,0.3)",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
             {pieData.map((entry, index) => (
               <div key={entry.code} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-[10px] font-medium">{entry.name}</span>
                  <span className="text-[10px] text-muted-foreground tabular-nums">{entry.value.toLocaleString("fr-FR")}</span>
               </div>
             ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

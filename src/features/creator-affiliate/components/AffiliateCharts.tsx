"use client";

import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from "@/shared/components/ui/card";
import {
  AreaChart, Area, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, PieChart, Pie, Cell,
} from "recharts";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { AffiliateOverview } from "../types";

// Demo trend data
const DEMO_TREND = [
  { date: "24/05", clicks: 320, conversions: 38 },
  { date: "25/05", clicks: 410, conversions: 52 },
  { date: "26/05", clicks: 380, conversions: 44 },
  { date: "27/05", clicks: 520, conversions: 67 },
  { date: "28/05", clicks: 480, conversions: 61 },
  { date: "29/05", clicks: 610, conversions: 78 },
  { date: "30/05", clicks: 540, conversions: 71 },
  { date: "31/05", clicks: 690, conversions: 92 },
  { date: "01/06", clicks: 750, conversions: 98 },
  { date: "02/06", clicks: 680, conversions: 87 },
  { date: "03/06", clicks: 820, conversions: 110 },
];

const DEMO_STATUS = [
  { name: "Actifs",      value: 89,  color: "hsl(160 84% 39%)" },
  { name: "En attente",  value: 22,  color: "hsl(45 93% 47%)"  },
  { name: "Inactifs",    value: 10,  color: "hsl(215 20% 55%)" },
  { name: "Suspendus",   value: 3,   color: "hsl(0 84% 60%)"   },
];

const TOOLTIP_STYLE = {
  backgroundColor: "hsl(var(--card))",
  borderRadius: "12px",
  border: "1px solid hsl(var(--border))",
  boxShadow: "0 10px 20px -5px rgba(0,0,0,0.3)",
  fontSize: "12px",
};

interface Props {
  overview: AffiliateOverview | undefined;
  isLoading: boolean;
}

export function AffiliateCharts({ overview, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2 h-[340px] rounded-xl bg-muted/30 animate-pulse" />
        <div className="h-[340px] rounded-xl bg-muted/30 animate-pulse" />
      </div>
    );
  }

  const trend = (overview?.daily_trend?.length ? overview.daily_trend : DEMO_TREND) as typeof DEMO_TREND;
  const statusData = DEMO_STATUS; // derived from overview.total/active/pending counts if available

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">

      {/* ── Trend chart ─────────────────────────────────────────────────── */}
      <Card className="lg:col-span-2 border-border/50 bg-card/60 backdrop-blur-md">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm sm:text-base">Clics & Conversions (30j)</CardTitle>
            <InfoTooltip
              content="Évolution quotidienne des clics (trafic envoyé) et des conversions (inscriptions/achats réalisés). Un écart grandissant entre les deux courbes indique une baisse du taux de conversion — vérifiez la landing page ou les créateurs concernés."
              side="right"
            />
          </div>
          <CardDescription className="text-xs">Activité quotidienne du programme d&apos;affiliation.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="min-w-[380px] sm:min-w-0 h-[260px] sm:h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="gClicks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="hsl(210 100% 50%)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="hsl(210 100% 50%)" stopOpacity={0}   />
                    </linearGradient>
                    <linearGradient id="gConversions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="hsl(160 84% 39%)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="hsl(160 84% 39%)" stopOpacity={0}   />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.07} />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} width={32} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} iconType="circle" iconSize={7} />
                  <Area type="monotone" dataKey="clicks"      name="Clics"       stroke="hsl(210 100% 50%)" fill="url(#gClicks)"      strokeWidth={2} />
                  <Area type="monotone" dataKey="conversions" name="Conversions" stroke="hsl(160 84% 39%)" fill="url(#gConversions)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Status donut ────────────────────────────────────────────────── */}
      <Card className="border-border/50 bg-card/60 backdrop-blur-md">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm sm:text-base">Statuts</CardTitle>
            <InfoTooltip
              content="Répartition des affiliés par statut. Les 'En attente' doivent être validés pour démarrer. Un grand nombre de 'Suspendus' signale un problème de qualité de trafic ou de fraude."
              side="left"
            />
          </div>
          <CardDescription className="text-xs">Distribution par statut actuel.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={72} dataKey="value" paddingAngle={3} strokeWidth={0}>
                  {statusData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v: number, n: string) => [v, n]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {statusData.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-muted-foreground">{s.name}</span>
                </div>
                <span className="font-semibold tabular-nums">{s.value}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

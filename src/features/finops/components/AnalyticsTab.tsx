"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Badge } from "@/shared/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, PieChart, Pie, Cell,
} from "recharts";
import {
  DollarSign, TrendingUp, TrendingDown, Users, Search, Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  useFinOpsOverview, useFinOpsDailyCosts,
  useFinOpsByFeature, useFinOpsTopUsers,
} from "../hooks/use-finops";
import { DateRangeFilter, getDefaultDateRange, type DateRangeValue } from "./DateRangeFilter";
import { InfoTooltip } from "./InfoTooltip";
import { FEATURE_LABELS, PROVIDER_LABELS, type ProviderKey, type FeatureKey } from "../types";

// ─── Colors ──────────────────────────────────────────────────────────────────
const PROVIDER_COLORS: Record<ProviderKey, string> = {
  openai:     "hsl(199 89% 48%)",
  gemini:     "hsl(262 83% 58%)",
  elevenlabs: "hsl(25 95% 53%)",
  pdf_engine: "hsl(189 94% 43%)",
  qdrant:     "hsl(160 84% 39%)",
  s3:         "hsl(45 93% 47%)",
  postgresql: "hsl(239 84% 67%)",
  redis:      "hsl(0 84% 60%)",
};

const FEATURE_COLORS = [
  "hsl(199 89% 48%)", "hsl(262 83% 58%)", "hsl(189 94% 43%)",
  "hsl(160 84% 39%)", "hsl(25 95% 53%)",  "hsl(239 84% 67%)",
  "hsl(45 93% 47%)",  "hsl(0 84% 60%)",   "hsl(215 20% 55%)",
];

const ALL_PROVIDERS: ProviderKey[] = [
  "openai","gemini","elevenlabs","pdf_engine","qdrant","s3","postgresql","redis",
];

const TOOLTIP_STYLE = {
  backgroundColor: "hsl(var(--card))",
  borderRadius: "12px",
  border: "1px solid hsl(var(--border))",
  boxShadow: "0 10px 20px -5px rgba(0,0,0,0.3)",
  fontSize: "12px",
};

// ─── Demo data ────────────────────────────────────────────────────────────────
const DEMO_DAILY = [
  { date:"28/05", openai:12.4,gemini:8.2,elevenlabs:3.1,pdf_engine:1.5,qdrant:0.8,s3:0.4,postgresql:0.3,redis:0.2 },
  { date:"29/05", openai:15.1,gemini:9.4,elevenlabs:4.2,pdf_engine:1.8,qdrant:0.9,s3:0.5,postgresql:0.3,redis:0.2 },
  { date:"30/05", openai:18.3,gemini:11.2,elevenlabs:5.0,pdf_engine:2.1,qdrant:1.1,s3:0.6,postgresql:0.4,redis:0.3 },
  { date:"31/05", openai:14.7,gemini:8.9,elevenlabs:3.8,pdf_engine:1.6,qdrant:0.9,s3:0.5,postgresql:0.3,redis:0.2 },
  { date:"01/06", openai:21.2,gemini:13.4,elevenlabs:6.2,pdf_engine:2.4,qdrant:1.3,s3:0.7,postgresql:0.5,redis:0.3 },
  { date:"02/06", openai:19.8,gemini:12.1,elevenlabs:5.5,pdf_engine:2.2,qdrant:1.2,s3:0.6,postgresql:0.4,redis:0.3 },
  { date:"03/06", openai:23.5,gemini:14.8,elevenlabs:7.1,pdf_engine:2.7,qdrant:1.5,s3:0.8,postgresql:0.6,redis:0.4 },
];

const DEMO_FEATURES: { feature: FeatureKey; cost_eur: number; pct: number }[] = [
  { feature:"coaching",         cost_eur:121.3, pct:35 },
  { feature:"cv_analysis",      cost_eur:69.4,  pct:20 },
  { feature:"embeddings",       cost_eur:52.1,  pct:15 },
  { feature:"transcription",    cost_eur:34.7,  pct:10 },
  { feature:"matching",         cost_eur:27.8,  pct:8  },
  { feature:"cv_generation",    cost_eur:17.3,  pct:5  },
  { feature:"image_generation", cost_eur:13.9,  pct:4  },
  { feature:"storage",          cost_eur:6.9,   pct:2  },
  { feature:"infra",            cost_eur:3.1,   pct:1  },
];

const DEMO_USERS = [
  { user_id:"1", user_email:"sarah.j@example.com",  total_cost_eur:28.4, total_requests:1234, last_activity:"2026-06-03" },
  { user_id:"2", user_email:"marc.l@example.com",   total_cost_eur:22.1, total_requests:987,  last_activity:"2026-06-02" },
  { user_id:"3", user_email:"elena.d@example.com",  total_cost_eur:18.9, total_requests:756,  last_activity:"2026-06-03" },
  { user_id:"4", user_email:"thomas.m@example.com", total_cost_eur:15.3, total_requests:612,  last_activity:"2026-06-01" },
  { user_id:"5", user_email:"julie.r@example.com",  total_cost_eur:12.8, total_requests:511,  last_activity:"2026-06-03" },
  { user_id:"6", user_email:"alex.b@example.com",   total_cost_eur:10.1, total_requests:403,  last_activity:"2026-06-02" },
  { user_id:"7", user_email:"claire.v@example.com", total_cost_eur:8.7,  total_requests:347,  last_activity:"2026-06-01" },
];

// ─── Component ────────────────────────────────────────────────────────────────
export function AnalyticsTab() {
  const [search,    setSearch]    = useState("");
  const [dateRange, setDateRange] = useState<DateRangeValue>(getDefaultDateRange());

  const params = { date_from: dateRange.date_from, date_to: dateRange.date_to };

  const { data: overview }   = useFinOpsOverview(params);
  const { data: dailyCosts } = useFinOpsDailyCosts(params);
  const { data: byFeature }  = useFinOpsByFeature(params);
  const { data: topUsers }   = useFinOpsTopUsers(50, params);

  const chartData   = dailyCosts ?? DEMO_DAILY;
  const featureData = byFeature  ?? DEMO_FEATURES;
  const usersData   = topUsers   ?? DEMO_USERS;

  const totalCost   = overview?.total_cost_eur    ?? 346.5;
  const revenue     = overview?.estimated_revenue ?? 1200;
  const margin      = overview?.gross_margin_pct  ?? 34.5;
  const costPerUser = overview?.cost_per_user     ?? 0.87;
  const totalReqs   = overview?.total_requests    ?? 4850;
  const activeUsers = overview?.active_users      ?? 398;

  const filtered = usersData.filter((u) =>
    u.user_email.toLowerCase().includes(search.toLowerCase())
  );
  const avgCost = totalCost / Math.max(activeUsers, 1);

  return (
    <div className="space-y-4 sm:space-y-6">

      {/* Date filter */}
      <DateRangeFilter value={dateRange} onChange={setDateRange} />

      {/* ── KPI grid: 2 cols on mobile, 3 on md, 6 on xl ─────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
        <KpiCard title="Coût Total"       value={`${totalCost.toFixed(2)}€`}           icon={DollarSign}  colorPreset="rose"    trend={{ value:12, isPositive:false }} tooltip="Somme de toutes les dépenses IA sur la période — OpenAI, Gemini, ElevenLabs, infrastructure, stockage. Suivez cette métrique pour détecter les dérives budgétaires avant qu'elles impactent la marge." />
        <KpiCard title="Revenue Estimé"   value={`${revenue.toLocaleString("fr-FR")}€`} icon={TrendingUp}  colorPreset="emerald" trend={{ value:8,  isPositive:true  }} tooltip="Calculé depuis vos vrais abonnés Premium actifs × leur prix d'abonnement mensuel. C'est votre CA brut avant toute déduction." />
        <KpiCard title="Marge Brute"      value={`${margin.toFixed(1)}%`}               icon={margin>=0?TrendingUp:TrendingDown} colorPreset={margin>=20?"emerald":margin>=0?"amber":"rose"} tooltip="(Revenue − Coûts) ÷ Revenue × 100. En dessous de 20% : risque économique. Au-dessus de 50% : modèle très sain. C'est votre indicateur de viabilité n°1." />
        <KpiCard title="Coût / User"      value={`${costPerUser.toFixed(3)}€`}           icon={Users}       colorPreset="cyan"    trend={{ value:3,  isPositive:false }} tooltip="Coût IA moyen par utilisateur actif. Comparez à votre ARPU : si coût > ARPU × marge cible, le modèle n'est pas rentable à cette échelle." />
        <KpiCard title="Requêtes IA"      value={totalReqs.toLocaleString("fr-FR")}      icon={Activity}    colorPreset="violet"  tooltip="Nombre total d'appels IA enregistrés (tous providers). Un pic anormal peut indiquer un bug, une boucle ou une utilisation abusive." />
        <KpiCard title="Users Actifs"     value={activeUsers.toLocaleString("fr-FR")}    icon={Users}       colorPreset="primary" tooltip="Utilisateurs distincts ayant généré au moins un coût IA sur la période. Dénominateur pour le calcul du coût/user." />
      </div>

      {/* ── Charts ────────────────────────────────────────────────────────── */}
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">

        {/* Stacked bar — scrollable on mobile */}
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="pb-2 sm:pb-4">
            <div className="flex items-center gap-2">
              <CardTitle className="text-sm sm:text-base">Coûts par Provider / Jour</CardTitle>
              <InfoTooltip
                content="Chaque barre = dépenses d'une journée ventilées par provider. Permet de détecter des journées anormalement coûteuses et d'identifier le service responsable."
                side="right"
              />
            </div>
            <CardDescription className="text-xs">Empilé par provider sur la période sélectionnée.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Scrollable wrapper on mobile */}
            <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="min-w-[440px] sm:min-w-0 h-[260px] sm:h-[290px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ right: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.07} />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"hsl(var(--muted-foreground))" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"hsl(var(--muted-foreground))" }} tickFormatter={(v)=>`${v}€`} width={38} />
                    <Tooltip
                      contentStyle={TOOLTIP_STYLE}
                      formatter={(v:number, n:string)=>[`${v.toFixed(3)}€`, PROVIDER_LABELS[n as ProviderKey]??n]}
                    />
                    <Legend wrapperStyle={{ fontSize:10, paddingTop:12 }} iconType="circle" iconSize={6} formatter={(v)=>PROVIDER_LABELS[v as ProviderKey]??v} />
                    {ALL_PROVIDERS.map((p, i)=>(
                      <Bar key={p} dataKey={p} stackId="s" fill={PROVIDER_COLORS[p]} radius={i===ALL_PROVIDERS.length-1?[3,3,0,0]:undefined} />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Donut — full width on mobile */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-2 sm:pb-4">
            <div className="flex items-center gap-2">
              <CardTitle className="text-sm sm:text-base">Par Feature</CardTitle>
              <InfoTooltip
                content="Montre où va l'argent IA dans le produit. Si une feature représente 80% des coûts mais peu de valeur, c'est un signal d'alerte prioritaire."
                side="left"
              />
            </div>
            <CardDescription className="text-xs">Répartition du coût total.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[160px] sm:h-[170px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={featureData} cx="50%" cy="50%" innerRadius={48} outerRadius={68} dataKey="cost_eur" nameKey="feature" paddingAngle={2} strokeWidth={0}>
                    {featureData.map((_,i)=><Cell key={i} fill={FEATURE_COLORS[i%FEATURE_COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v:number,n:string)=>[`${v.toFixed(2)}€`, FEATURE_LABELS[n as FeatureKey]??n]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2">
              {featureData.map((item,i)=>(
                <div key={item.feature} className="flex items-center justify-between gap-1 min-w-0">
                  <div className="flex items-center gap-1 min-w-0">
                    <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor:FEATURE_COLORS[i%FEATURE_COLORS.length] }} />
                    <span className="text-[10px] text-muted-foreground truncate">
                      {FEATURE_LABELS[item.feature as FeatureKey]??item.feature}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold tabular-nums shrink-0">{item.pct}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Top Users ─────────────────────────────────────────────────────── */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-sm sm:text-base">Top Utilisateurs</CardTitle>
                <InfoTooltip
                  content="Classement par coût IA décroissant. Identifiez les heavy-users, détectez les abus et comprenez qui tire la dépense vers le haut."
                  side="right"
                />
              </div>
              <CardDescription className="text-xs">{filtered.length} résultats sur la période.</CardDescription>
            </div>
            <div className="relative w-full sm:w-56">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input placeholder="Filtrer par email..." className="pl-9 h-9 text-sm" value={search} onChange={(e)=>setSearch(e.target.value)} />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 sm:px-6">

          {/* ── Mobile: card list ─────────────────────────────────────────── */}
          <div className="sm:hidden divide-y divide-border">
            {filtered.map((user,i)=>{
              const isHigh = user.total_cost_eur > avgCost*2;
              const isMid  = user.total_cost_eur > avgCost;
              return (
                <div key={user.user_id} className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs text-muted-foreground font-mono w-5 shrink-0">
                      {String(i+1).padStart(2,"0")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate max-w-[160px]">{user.user_email}</p>
                      <p className="text-[10px] text-muted-foreground">{user.total_requests.toLocaleString("fr-FR")} req.</p>
                    </div>
                  </div>
                  <span className={cn("font-bold font-mono text-sm shrink-0",isHigh?"text-rose-500":isMid?"text-amber-500":"text-foreground")}>
                    {user.total_cost_eur.toFixed(2)}€
                  </span>
                </div>
              );
            })}
          </div>

          {/* ── Desktop: table ────────────────────────────────────────────── */}
          <div className="hidden sm:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10">#</TableHead>
                  <TableHead>Utilisateur</TableHead>
                  <TableHead className="text-right">
                    <span className="flex items-center justify-end gap-1.5">
                      Requêtes
                      <InfoTooltip content="Nombre d'appels IA effectués par cet utilisateur sur la période." side="top" />
                    </span>
                  </TableHead>
                  <TableHead className="text-right">
                    <span className="flex items-center justify-end gap-1.5">
                      Coût Total
                      <InfoTooltip content="Rouge = dépasse 2× la moyenne. Amber = entre 1× et 2×. À surveiller en priorité." side="top" />
                    </span>
                  </TableHead>
                  <TableHead className="text-right">Dernière Activité</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((user,i)=>{
                  const isHigh = user.total_cost_eur > avgCost*2;
                  const isMid  = user.total_cost_eur > avgCost;
                  return (
                    <TableRow key={user.user_id} className="hover:bg-muted/20">
                      <TableCell className="text-muted-foreground font-mono text-xs">{String(i+1).padStart(2,"0")}</TableCell>
                      <TableCell className="font-medium text-sm">{user.user_email}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{user.total_requests.toLocaleString("fr-FR")}</TableCell>
                      <TableCell className="text-right">
                        <span className={cn("font-bold font-mono text-sm",isHigh?"text-rose-500":isMid?"text-amber-500":"text-foreground")}>
                          {user.total_cost_eur.toFixed(3)}€
                        </span>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground text-xs">
                        {new Date(user.last_activity).toLocaleDateString("fr-FR")}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}

// ─── KPI card ─────────────────────────────────────────────────────────────────
function KpiCard({ title, value, icon: Icon, colorPreset, trend, tooltip }: {
  title: string;
  value: string | number;
  icon: React.ElementType;
  colorPreset: "primary"|"violet"|"emerald"|"amber"|"cyan"|"rose";
  trend?: { value: number; isPositive: boolean };
  tooltip: string;
}) {
  const colors: Record<string,string> = {
    primary:"bg-primary/10 text-primary", violet:"bg-violet-500/10 text-violet-500",
    emerald:"bg-emerald-500/10 text-emerald-500", amber:"bg-amber-500/10 text-amber-500",
    cyan:"bg-cyan-500/10 text-cyan-500", rose:"bg-rose-500/10 text-rose-500",
  };
  return (
    <div className="rounded-xl border border-border/50 bg-card/60 backdrop-blur-md shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 p-3 sm:p-4">
      <div className="flex items-start justify-between mb-2 sm:mb-3">
        <div className="flex items-center gap-1 min-w-0">
          <p className="text-[10px] sm:text-xs font-medium text-muted-foreground leading-tight truncate">{title}</p>
          <InfoTooltip content={tooltip} side="top" />
        </div>
        <div className={cn("p-1 sm:p-1.5 rounded-lg shrink-0 ml-1", colors[colorPreset])}>
          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </div>
      </div>
      <p className="text-xl sm:text-2xl font-black tabular-nums truncate">{value}</p>
      {trend && (
        <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
          <span className={cn("font-semibold px-1 py-0.5 rounded text-[9px]", trend.isPositive?"bg-emerald-500/10 text-emerald-500":"bg-rose-500/10 text-rose-500")}>
            {trend.isPositive?"+":`−`}{Math.abs(trend.value)}%
          </span>
          <span className="hidden sm:inline">vs période préc.</span>
        </p>
      )}
    </div>
  );
}

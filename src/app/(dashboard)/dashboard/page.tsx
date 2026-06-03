"use client";

import { useCreatorStats } from "@/features/creators/hooks/use-creators";
import { useSocialLeadStats } from "@/features/social-leads/hooks/use-social-leads";
import { MetricCard } from "@/shared/components/cards/MetricCard";
import { 
  Users, 
  MessageCircle, 
  Zap, 
  UserCheck,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Send,
  Download,
  Clock
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import { Badge } from "@/shared/components/ui/badge";
import { motion } from "framer-motion";

const chartData = [
  { date: "01/05", contacts: 12 },
  { date: "05/05", contacts: 18 },
  { date: "10/05", contacts: 15 },
  { date: "15/05", contacts: 25 },
  { date: "20/05", contacts: 32 },
  { date: "25/05", contacts: 28 },
  { date: "30/05", contacts: 45 },
];

const recentActivity = [
  {
    id: 1,
    user: "Sarah J.",
    action: "Créateur contacté",
    platform: "TikTok",
    time: "Il y a 2h",
    avatar: undefined
  },
  {
    id: 2,
    user: "Marc L.",
    action: "Réponse reçue",
    platform: "Instagram",
    time: "Il y a 4h",
    avatar: undefined
  },
  {
    id: 3,
    user: "Elena D.",
    action: "Onboarding complété",
    platform: "YouTube",
    time: "Il y a 1j",
    avatar: undefined
  }
];

export default function DashboardPage() {
  const { data: creatorStats } = useCreatorStats();
  const { data: leadStats } = useSocialLeadStats();

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Vue d&apos;ensemble</h1>
          <p className="text-muted-foreground capitalize">{today}</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" /> Exporter
          </Button>
          <Button size="sm" className="glow-primary">
            <Plus className="mr-2 h-4 w-4" /> Nouveau Créateur
          </Button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Créateurs contactés"
          value={leadStats?.total || 0}
          icon={Users}
          colorPreset="primary"
          trend={{ value: 12, isPositive: true }}
        />
        <MetricCard
          title="Taux de réponse"
          value="24.5%"
          icon={MessageCircle}
          colorPreset="cyan"
          trend={{ value: 3.2, isPositive: true }}
        />
        <MetricCard
          title="Campagnes actives"
          value="8"
          icon={Zap}
          colorPreset="amber"
          trend={{ value: 1, isPositive: false }}
        />
        <MetricCard
          title="Creators onboardés"
          value={creatorStats?.total || 0}
          icon={UserCheck}
          colorPreset="emerald"
          trend={{ value: 8, isPositive: true }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* Recent Activity */}
        <Card className="lg:col-span-4 border-border bg-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Activité récente</CardTitle>
                <CardDescription>Les dernières interactions avec les créateurs.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-primary font-semibold">Voir tout</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between group">
                  <div className="flex items-center space-x-4">
                    <AppAvatar name={activity.user} src={activity.avatar} className="h-10 w-10 border border-border" />
                    <div>
                      <p className="text-sm font-semibold leading-none">{activity.user}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.action}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-wider">
                      {activity.platform}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center">
                      <Clock className="h-3 w-3 mr-1" /> {activity.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="lg:col-span-3 border-border bg-card">
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>Accédez directement aux outils essentiels.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <Button variant="outline" className="h-14 justify-start hover:bg-primary/5 hover:border-primary/50 transition-all group">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                <Send className="h-4 w-4 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold leading-none">Contacter un créateur</p>
                <p className="text-[10px] text-muted-foreground mt-1">Lancer une nouvelle conversation</p>
              </div>
            </Button>
            <Button variant="outline" className="h-14 justify-start hover:bg-amber-500/5 hover:border-amber-500/50 transition-all group">
              <div className="h-8 w-8 rounded-lg bg-amber-500/10 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                <Zap className="h-4 w-4 text-amber-500" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold leading-none">Nouvelle campagne</p>
                <p className="text-[10px] text-muted-foreground mt-1">Créer un nouveau projet marketing</p>
              </div>
            </Button>
            <Button variant="outline" className="h-14 justify-start hover:bg-cyan-500/5 hover:border-cyan-500/50 transition-all group">
              <div className="h-8 w-8 rounded-lg bg-cyan-500/10 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                <MessageCircle className="h-4 w-4 text-cyan-500" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold leading-none">Réponses en attente</p>
                <p className="text-[10px] text-muted-foreground mt-1">Gérer les messages non lus</p>
              </div>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Chart Section */}
      <Card className="border-border bg-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Évolution des contacts</CardTitle>
              <CardDescription>Contacts initiés sur les 30 derniers jours.</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-emerald-500 border-emerald-500/20 bg-emerald-500/5">+18.5%</Badge>
              <span className="text-xs text-muted-foreground">vs mois dernier</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorContacts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    borderRadius: '12px', 
                    border: '1px solid hsl(var(--border))',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="contacts" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorContacts)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

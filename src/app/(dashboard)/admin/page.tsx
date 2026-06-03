"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { MetricCard } from "@/shared/components/cards/MetricCard";
import { 
  Users, 
  TrendingUp, 
  BarChart3, 
  UserPlus, 
  Mail, 
  History,
  Shield,
  Plus,
  MoreVertical,
  CheckCircle2,
  Clock
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Badge } from "@/shared/components/ui/badge";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";

const funnelData = [
  { name: "Découverts", value: 1200, fill: "hsl(var(--primary) / 0.4)" },
  { name: "Contactés", value: 800, fill: "hsl(var(--primary) / 0.6)" },
  { name: "Répondus", value: 450, fill: "hsl(var(--primary) / 0.8)" },
  { name: "Onboardés", value: 120, fill: "hsl(var(--primary))" },
];

const teamMembers = [
  { id: 1, name: "Alex Durand", role: "Admin", lastSeen: "Il y a 10 min", status: "Actif" },
  { id: 2, name: "Sophie Martin", role: "Manager", lastSeen: "Il y a 1h", status: "Actif" },
  { id: 3, name: "Lucas Petit", role: "Support", lastSeen: "Hier", status: "Inactif" },
];

const templates = [
  { id: 1, title: "Premier Contact TikTok", platform: "TikTok", preview: "Bonjour ! On adore votre contenu..." },
  { id: 2, title: "Relance Partenariat", platform: "Instagram", preview: "On revient vers vous concernant..." },
];

export default function AdminPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Administration</h1>
          <p className="text-muted-foreground">Gestion globale du programme Karria Creator.</p>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-card border border-border h-12 p-1">
          <TabsTrigger value="overview" className="px-6">Vue d&apos;ensemble</TabsTrigger>
          <TabsTrigger value="team" className="px-6">Équipe</TabsTrigger>
          <TabsTrigger value="templates" className="px-6">Templates</TabsTrigger>
          <TabsTrigger value="logs" className="px-6">Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard title="Total Budget" value="12,500€" icon={BarChart3} colorPreset="primary" />
            <MetricCard title="ROI Moyen" value="4.2x" icon={TrendingUp} colorPreset="emerald" />
            <MetricCard title="Nouveaux ce mois" value="+45" icon={UserPlus} colorPreset="cyan" />
            <MetricCard title="Satisfaction" value="98%" icon={Shield} colorPreset="amber" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Tunnel de conversion</CardTitle>
                <CardDescription>Performance globale du recrutement.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={funnelData} margin={{ left: 40, right: 40 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} strokeOpacity={0.1} />
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="name" 
                        type="category" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: 'hsl(var(--foreground))', fontWeight: 'bold' }}
                      />
                      <Tooltip 
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                      />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={40}>
                        {funnelData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Évolution mensuelle</CardTitle>
                <CardDescription>Nombre de nouveaux créateurs par mois.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { month: "Jan", count: 20 },
                      { month: "Feb", count: 35 },
                      { month: "Mar", count: 25 },
                      { month: "Apr", count: 45 },
                      { month: "May", count: 60 },
                      { month: "Jun", count: 55 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }} />
                      <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Membres de l&apos;équipe</CardTitle>
                <CardDescription>Gérez les accès de votre équipe administrative.</CardDescription>
              </div>
              <Button size="sm" className="glow-primary">
                <Plus className="mr-2 h-4 w-4" /> Inviter
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Membre</TableHead>
                    <TableHead>Rôle</TableHead>
                    <TableHead>Dernière connexion</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teamMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          <AppAvatar name={member.name} className="h-8 w-8" />
                          {member.name}
                        </div>
                      </TableCell>
                      <TableCell>{member.role}</TableCell>
                      <TableCell className="text-muted-foreground">{member.lastSeen}</TableCell>
                      <TableCell>
                        <Badge variant={member.status === "Actif" ? "default" : "secondary"}>
                          {member.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <Card key={template.id} className="border-border bg-card group hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider">{template.platform}</Badge>
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Plus className="h-4 w-4" /></Button>
                  </div>
                  <CardTitle className="text-lg">{template.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2 italic italic italic">
                    &quot;{template.preview}&quot;
                  </p>
                </CardContent>
                <div className="p-4 pt-0 flex justify-end">
                  <Button variant="ghost" size="sm" className="text-primary font-bold">Éditer</Button>
                </div>
              </Card>
            ))}
            <button className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center text-muted-foreground hover:border-primary/50 hover:text-primary transition-all min-h-[160px]">
              <Plus className="h-8 w-8 mb-2" />
              <span className="font-semibold">Créer un template</span>
            </button>
          </div>
        </TabsContent>

        <TabsContent value="logs" className="space-y-6">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Logs d&apos;activité</CardTitle>
              <CardDescription>Historique complet des actions effectuées par l&apos;équipe.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {[
                  { user: "Alex Durand", action: "a modifié le template 'Relance'", time: "Il y a 5 min" },
                  { user: "Sophie Martin", action: "a invité un nouveau créateur", time: "Il y a 12 min" },
                  { user: "Alex Durand", action: "a supprimé un lead non viable", time: "Il y a 45 min" },
                ].map((log, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="relative">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <History className="h-4 w-4 text-primary" />
                      </div>
                      {i !== 2 && <div className="absolute top-8 left-1/2 -translate-x-1/2 w-px h-8 bg-border" />}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-sm">
                        <span className="font-bold">{log.user}</span> {log.action}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center">
                        <Clock className="h-3 w-3 mr-1" /> {log.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

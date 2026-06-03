"use client";

import { useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui/tabs";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { BarChart2, Sliders, Database, Settings2, Download } from "lucide-react";
import { AnalyticsTab }    from "@/features/finops/components/AnalyticsTab";
import { SimulatorTab }    from "@/features/finops/components/SimulatorTab";
import { DataExplorerTab } from "@/features/finops/components/DataExplorerTab";
import { SettingsTab }     from "@/features/finops/components/SettingsTab";

const TABS = [
  { id: "analytics", label: "Analytics",   icon: BarChart2  },
  { id: "simulator", label: "Simulateur",  icon: Sliders    },
  { id: "explorer",  label: "Explorateur", icon: Database   },
  { id: "settings",  label: "Paramètres",  icon: Settings2  },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function FinOpsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("analytics");

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-700">

      {/* ── Hero header ───────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-slate-700/60 p-4 sm:p-6 md:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {/* Glow layers */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_80%_0%,_hsl(210_100%_50%_/_0.12),_transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_10%_100%,_hsl(262_100%_60%_/_0.07),_transparent)]" />
        {/* Grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(210 100% 80%) 1px,transparent 1px),linear-gradient(90deg,hsl(210 100% 80%) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            {/* Live badge */}
            <div className="flex items-center gap-2">
              <Badge className="gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] uppercase tracking-widest px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
                Live
              </Badge>
              <span className="text-[11px] sm:text-xs text-slate-500">Données en temps réel</span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
                FinOps{" "}
                <span className="text-gradient-karria">Command Center</span>
              </h1>
              <p className="mt-1.5 text-slate-400 text-xs sm:text-sm md:text-base max-w-lg leading-relaxed">
                Pilotez la rentabilité de Karria — coûts IA, marges et projections de croissance.
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-600 self-start sm:self-auto"
          >
            <Download className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Exporter</span>
            <span className="sm:hidden">Export</span>
          </Button>
        </div>
      </div>

      {/* ── Tabs ──────────────────────────────────────────────────────────── */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as TabId)}
        className="space-y-4 sm:space-y-6"
      >
        {/* Tab bar — full-width on mobile, icons + labels on desktop */}
        <TabsList className="bg-card border border-border h-11 sm:h-12 p-1 flex w-full">
          {TABS.map(({ id, label, icon: Icon }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 transition-all data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="text-[10px] sm:text-sm font-medium truncate">
                {label}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="analytics" className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200">
          <AnalyticsTab />
        </TabsContent>
        <TabsContent value="simulator" className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200">
          <SimulatorTab />
        </TabsContent>
        <TabsContent value="explorer"  className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200">
          <DataExplorerTab />
        </TabsContent>
        <TabsContent value="settings"  className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200">
          <SettingsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

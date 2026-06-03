"use client";

import { useState } from "react";
import {
  LayoutDashboard, Database, CreditCard, Download,
  ChevronLeft, ChevronRight, AlertTriangle,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Button }  from "@/shared/components/ui/button";
import { Badge }   from "@/shared/components/ui/badge";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";

// Feature components
import { UsageStats }             from "@/features/user-usage/components/UsageStats";
import { UsageCharts }            from "@/features/user-usage/components/UsageCharts";
import { TopConsumers }           from "@/features/user-usage/components/TopConsumers";
import { FeatureSaturationTable } from "@/features/user-usage/components/FeatureSaturationTable";
import { UsageFiltersView }       from "@/features/user-usage/components/UsageFilters";
import { UsageExplorerTable }     from "@/features/user-usage/components/UsageExplorerTable";
import { UsageMobileCard }        from "@/features/user-usage/components/UsageMobileCard";
import { CreditModal }            from "@/features/user-usage/components/CreditModal";
import { PlansTab }               from "@/features/user-usage/components/PlansTab";

// Shared date range filter (same component as FinOps)
import {
  DateRangeFilter,
  getDefaultDateRange,
  type DateRangeValue,
} from "@/features/finops/components/DateRangeFilter";

// Hooks & types
import {
  useUsageAnalytics, useUsageExplorer,
  useUpdateUsage, useResetUsage,
  useSubscriptionPlans, useUsageFiltersConfig,
} from "@/features/user-usage/hooks/use-user-usage";
import { UsageFilters, UsageRecord } from "@/features/user-usage/types";

// ─── Tab definitions ──────────────────────────────────────────────────────────
const TABS = [
  { id: "overview", label: "Vue d'ensemble", icon: LayoutDashboard },
  { id: "explorer", label: "Explorateur",    icon: Database        },
  { id: "plans",    label: "Forfaits",        icon: CreditCard      },
] as const;
type TabId = (typeof TABS)[number]["id"];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function UserUsagePage() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  // Overview date range (shared DateRangeFilter component)
  const [dateRange, setDateRange] = useState<DateRangeValue>(getDefaultDateRange());

  // Explorer filters
  const [filters, setFilters] = useState<UsageFilters>({
    page: 1,
    page_size: 10,
    order_by: "saturation_rate",
    order_direction: "desc",
  });

  // Modals
  const [creditRecord, setCreditRecord] = useState<UsageRecord | null>(null);
  const [resetRecord,  setResetRecord]  = useState<UsageRecord | null>(null);

  // Data
  const { data: config }                               = useUsageFiltersConfig();
  const { data: plans,     isLoading: plansLoading }   = useSubscriptionPlans();
  const { data: analytics, isLoading: analyticsLoading } = useUsageAnalytics({
    date_from: dateRange.date_from,
    date_to:   dateRange.date_to,
  });
  const { data: explorer, isLoading: explorerLoading } = useUsageExplorer(filters);

  const updateMutation = useUpdateUsage();
  const resetMutation  = useResetUsage();

  const isOverviewLoading = plansLoading || analyticsLoading;
  const totalPages        = explorer?.total_pages ?? 1;
  const currentPage       = filters.page ?? 1;

  const resetFilters = () =>
    setFilters({ page: 1, page_size: 10, order_by: "saturation_rate", order_direction: "desc" });

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-700">

      {/* ── Hero header — même pattern que FinOps/Companies ─────────────── */}
      <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-slate-700/60 p-4 sm:p-6 md:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_80%_0%,_hsl(262_100%_60%_/_0.12),_transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_10%_100%,_hsl(210_100%_50%_/_0.07),_transparent)]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(262 100% 80%) 1px,transparent 1px),linear-gradient(90deg,hsl(262 100% 80%) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge className="gap-1.5 bg-violet-500/10 text-violet-400 border border-violet-500/20 text-[10px] uppercase tracking-widest px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse inline-block" />
                Live
              </Badge>
              <span className="text-[11px] text-slate-500">Temps réel</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
              Consommation{" "}
              <span className="text-gradient-karria">Utilisateurs</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-lg leading-relaxed">
              Analysez la consommation des crédits IA, la saturation des forfaits et gérez les quotas individuels.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white self-start sm:self-auto"
          >
            <Download className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Exporter</span>
            <span className="sm:hidden">Export</span>
          </Button>
        </div>
      </div>

      {/* ── Tabs ─────────────────────────────────────────────────────────── */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as TabId)}
        className="space-y-4 sm:space-y-6"
      >
        <TabsList className="bg-card border border-border h-11 sm:h-12 p-1 flex w-full sm:w-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 sm:px-5 transition-all data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="text-[10px] sm:text-sm font-medium truncate">{label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* ────────── VUE D'ENSEMBLE ────────── */}
        <TabsContent
          value="overview"
          className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200 space-y-4 sm:space-y-6"
        >
          {/* Date range filter — même composant que FinOps */}
          <DateRangeFilter value={dateRange} onChange={setDateRange} />

          <UsageStats analytics={analytics} isLoading={isOverviewLoading} />
          <UsageCharts analytics={analytics} plans={plans} isLoading={isOverviewLoading} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <TopConsumers
              consumers={analytics?.top_consumers}
              plans={plans}
              isLoading={isOverviewLoading}
            />
            <FeatureSaturationTable
              features={analytics?.feature_stats}
              isLoading={isOverviewLoading}
            />
          </div>
        </TabsContent>

        {/* ────────── EXPLORATEUR ────────── */}
        <TabsContent
          value="explorer"
          className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200"
        >
          <div className="bg-card/40 backdrop-blur-sm border rounded-xl p-4 sm:p-6 space-y-4 sm:space-y-6">

            <UsageFiltersView
              filters={filters}
              config={config}
              plans={plans}
              onFiltersChange={setFilters}
              onReset={resetFilters}
            />

            {/* Desktop table */}
            <div className="hidden sm:block">
              <UsageExplorerTable
                records={explorer?.results ?? []}
                plans={plans}
                activePlanCode={filters.plan_code}
                onOfferCredits={setCreditRecord}
                onResetUsage={setResetRecord}
                isLoading={explorerLoading}
              />
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden space-y-3">
              {explorerLoading ? (
                [...Array(3)].map((_, i) => (
                  <div key={i} className="h-36 rounded-xl bg-muted/30 animate-pulse" />
                ))
              ) : (explorer?.results ?? []).length === 0 ? (
                <div className="h-32 flex items-center justify-center text-muted-foreground border border-dashed rounded-xl text-sm">
                  Aucune donnée pour ces filtres.
                </div>
              ) : (
                explorer!.results.map((record) => (
                  <UsageMobileCard
                    key={record.id}
                    record={record}
                    plans={plans}
                    activePlanCode={filters.plan_code}
                    onOfferCredits={setCreditRecord}
                    onResetUsage={setResetRecord}
                  />
                ))
              )}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">
                {(explorer?.count ?? 0).toLocaleString("fr-FR")}{" "}
                enregistrement{(explorer?.count ?? 0) > 1 ? "s" : ""}
                {totalPages > 1 && ` · Page ${currentPage} / ${totalPages}`}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8"
                  disabled={currentPage === 1}
                  onClick={() => setFilters((p) => ({ ...p, page: currentPage - 1 }))}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline ml-1">Précédent</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8"
                  disabled={currentPage >= totalPages}
                  onClick={() => setFilters((p) => ({ ...p, page: currentPage + 1 }))}
                >
                  <span className="hidden sm:inline mr-1">Suivant</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* ────────── FORFAITS ────────── */}
        <TabsContent
          value="plans"
          className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200"
        >
          <PlansTab
            plans={plans}
            isLoading={plansLoading}
            tierDistribution={analytics?.tier_distribution}
          />
        </TabsContent>
      </Tabs>

      {/* ── Modals ───────────────────────────────────────────────────────── */}
      <CreditModal
        record={creditRecord}
        onClose={() => setCreditRecord(null)}
        onConfirm={(newUsed) => {
          if (creditRecord) {
            updateMutation.mutate(
              { id: creditRecord.id.toString(), input: { used: newUsed } },
              { onSuccess: () => setCreditRecord(null) }
            );
          }
        }}
        isLoading={updateMutation.isPending}
      />

      {/* Reset usage confirmation */}
      <AlertDialog open={!!resetRecord} onOpenChange={(o) => !o && setResetRecord(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Réinitialiser le quota ?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Le quota de{" "}
              <span className="font-semibold text-foreground">
                {resetRecord?.user_email}
              </span>{" "}
              pour{" "}
              <span className="font-semibold text-foreground">
                {resetRecord?.feature_code}
              </span>{" "}
              sera remis à zéro. Action journalisée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              className="bg-amber-500 hover:bg-amber-600 text-white"
              onClick={() => {
                if (resetRecord) {
                  resetMutation.mutate(resetRecord.id.toString(), {
                    onSuccess: () => setResetRecord(null),
                  });
                }
              }}
            >
              Réinitialiser
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

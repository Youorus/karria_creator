"use client";

import { useState } from "react";
import {
  LayoutDashboard, Database, Share2, Download, ChevronLeft, ChevronRight,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Button } from "@/shared/components/ui/button";
import { Badge }  from "@/shared/components/ui/badge";

import { AffiliateStatsCards }  from "@/features/creator-affiliate/components/AffiliateStatsCards";
import { AffiliateCharts }      from "@/features/creator-affiliate/components/AffiliateCharts";
import { TopAffiliates }        from "@/features/creator-affiliate/components/TopAffiliates";
import { AffiliateFiltersBar }  from "@/features/creator-affiliate/components/AffiliateFilters";
import { AffiliateTable }       from "@/features/creator-affiliate/components/AffiliateTable";
import { AffiliateMobileCard }  from "@/features/creator-affiliate/components/AffiliateMobileCard";
import { PayoutModal }          from "@/features/creator-affiliate/components/PayoutModal";

import {
  useAffiliateOverview, useTopAffiliates,
  useAffiliates, useUpdateAffiliate, useProcessPayout,
} from "@/features/creator-affiliate/hooks/use-affiliates";
import { AffiliateFilters, AffiliateRecord } from "@/features/creator-affiliate/types";

const TABS = [
  { id: "overview",  label: "Vue d'ensemble", icon: LayoutDashboard },
  { id: "explorer",  label: "Affiliés",        icon: Database        },
] as const;
type TabId = (typeof TABS)[number]["id"];

const DEFAULT_FILTERS: AffiliateFilters = {
  page: 1,
  page_size: 10,
  order_by: "total_earned_eur",
  order_direction: "desc",
};

export default function AffiliatesPage() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [filters,   setFilters]   = useState<AffiliateFilters>(DEFAULT_FILTERS);
  const [payoutRec, setPayoutRec] = useState<AffiliateRecord | null>(null);

  const { data: overview, isLoading: overviewLoading } = useAffiliateOverview();
  const { data: topData,  isLoading: topLoading }      = useTopAffiliates(5);
  const { data: listData, isLoading: listLoading }     = useAffiliates(filters);
  const updateMutation = useUpdateAffiliate();
  const payoutMutation = useProcessPayout();

  const totalPages  = listData?.total_pages ?? 1;
  const currentPage = filters.page ?? 1;

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-700">

      {/* ── Hero header ───────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-slate-700/60 p-4 sm:p-6 md:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_80%_0%,_hsl(160_84%_39%_/_0.12),_transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_10%_100%,_hsl(210_100%_50%_/_0.07),_transparent)]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(hsl(160 84% 60%) 1px,transparent 1px),linear-gradient(90deg,hsl(160 84% 60%) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge className="gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] uppercase tracking-widest px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
                Live
              </Badge>
              <span className="text-[11px] text-slate-500">Temps réel</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
              Programme{" "}
              <span className="text-gradient-karria">Affiliation</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-lg leading-relaxed">
              Gérez vos créateurs affiliés — clics, conversions, commissions et versements en un seul endroit.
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

      {/* ── Tabs ──────────────────────────────────────────────────────────── */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabId)} className="space-y-4 sm:space-y-6">
        <TabsList className="bg-card border border-border h-11 sm:h-12 p-1 flex w-full sm:w-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 sm:px-5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="text-[10px] sm:text-sm font-medium truncate">{label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* ── Overview ───────────────────────────────────────────────────── */}
        <TabsContent value="overview" className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200 space-y-4 sm:space-y-6">
          <AffiliateStatsCards overview={overview} isLoading={overviewLoading} />
          <AffiliateCharts     overview={overview} isLoading={overviewLoading} />
          <TopAffiliates       affiliates={topData} isLoading={topLoading} />
        </TabsContent>

        {/* ── Explorer ───────────────────────────────────────────────────── */}
        <TabsContent value="explorer" className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200">
          <div className="bg-card/40 backdrop-blur-sm border rounded-xl p-4 sm:p-6 space-y-4 sm:space-y-6">

            <AffiliateFiltersBar
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(DEFAULT_FILTERS)}
            />

            {/* Desktop table */}
            <div className="hidden sm:block">
              <AffiliateTable
                records={listData?.results ?? []}
                isLoading={listLoading}
                onEdit={(rec) => {
                  // open edit modal — could extend with a drawer
                  console.log("edit", rec.id);
                }}
                onPayout={(rec) => setPayoutRec(rec)}
              />
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden space-y-3">
              {listLoading ? (
                [...Array(3)].map((_, i) => (
                  <div key={i} className="h-40 rounded-xl bg-muted/30 animate-pulse" />
                ))
              ) : (listData?.results ?? []).length === 0 ? (
                <div className="h-32 flex items-center justify-center text-muted-foreground border border-dashed rounded-xl text-sm">
                  Aucun affilié pour ces critères.
                </div>
              ) : (
                listData!.results.map((rec) => (
                  <AffiliateMobileCard
                    key={rec.id}
                    record={rec}
                    onEdit={(r) => console.log("edit", r.id)}
                    onPayout={(r) => setPayoutRec(r)}
                  />
                ))
              )}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">
                {(listData?.count ?? 0).toLocaleString("fr-FR")} affilié{(listData?.count ?? 0) > 1 ? "s" : ""}
                {totalPages > 1 && ` · Page ${currentPage} / ${totalPages}`}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline" size="sm" className="h-8"
                  disabled={currentPage === 1}
                  onClick={() => setFilters((p) => ({ ...p, page: currentPage - 1 }))}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline ml-1">Précédent</span>
                </Button>
                <Button
                  variant="outline" size="sm" className="h-8"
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
      </Tabs>

      {/* ── Payout modal ──────────────────────────────────────────────────── */}
      <PayoutModal
        record={payoutRec}
        onClose={() => setPayoutRec(null)}
        onConfirm={(amount, note) => {
          if (payoutRec) {
            payoutMutation.mutate(
              { id: payoutRec.id, input: { amount_eur: amount, note } },
              { onSuccess: () => setPayoutRec(null) }
            );
          }
        }}
        isLoading={payoutMutation.isPending}
      />
    </div>
  );
}

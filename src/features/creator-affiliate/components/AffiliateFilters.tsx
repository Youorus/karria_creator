"use client";

import { Input }  from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/shared/components/ui/select";
import { Search, RotateCcw, ArrowUpDown } from "lucide-react";
import {
  AffiliateFilters, AFFILIATE_STATUS_LABELS, AffiliateStatus,
} from "../types";

const STATUSES: AffiliateStatus[] = ["ACTIVE", "INACTIVE", "PENDING", "SUSPENDED"];

interface Props {
  filters: AffiliateFilters;
  onChange: (f: AffiliateFilters) => void;
  onReset: () => void;
}

export function AffiliateFiltersBar({ filters, onChange, onReset }: Props) {
  const set = (key: keyof AffiliateFilters, value: unknown) =>
    onChange({ ...filters, [key]: value === "all" || value === "" ? undefined : value, page: 1 });

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Rechercher nom, email ou code promo..."
            value={filters.search ?? ""}
            onChange={(e) => set("search", e.target.value)}
            className="pl-9 h-10"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none flex-wrap sm:flex-nowrap">
          {/* Status */}
          <Select
            value={filters.status ?? "all"}
            onValueChange={(v) => set("status", v)}
          >
            <SelectTrigger className="h-10 w-[160px]">
              <SelectValue placeholder="Tous les statuts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {AFFILIATE_STATUS_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Sort */}
          <Select
            value={`${filters.order_by ?? "total_earned_eur"}-${filters.order_direction ?? "desc"}`}
            onValueChange={(v) => {
              const [by, dir] = v.split("-") as [string, "asc" | "desc"];
              onChange({ ...filters, order_by: by, order_direction: dir, page: 1 });
            }}
          >
            <SelectTrigger className="h-10 w-[185px] gap-1.5">
              <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="total_earned_eur-desc">CA généré ↓</SelectItem>
              <SelectItem value="total_conversions-desc">Conversions ↓</SelectItem>
              <SelectItem value="total_clicks-desc">Clics ↓</SelectItem>
              <SelectItem value="pending_payout_eur-desc">En attente ↓</SelectItem>
              <SelectItem value="commission_rate-desc">Commission ↓</SelectItem>
              <SelectItem value="created_at-desc">Plus récents</SelectItem>
            </SelectContent>
          </Select>

          {/* Reset */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="h-10 gap-2 shrink-0 text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      {/* Active filter chips */}
      {(filters.search || filters.status) && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-muted-foreground">Filtres :</span>
          {filters.search && (
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/5 px-2 py-0.5 text-primary font-medium">
              &ldquo;{filters.search}&rdquo;
              <button onClick={() => set("search", "")} className="hover:text-rose-500">×</button>
            </span>
          )}
          {filters.status && (
            <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/5 px-2 py-0.5 text-violet-400 font-medium">
              {AFFILIATE_STATUS_LABELS[filters.status as AffiliateStatus] ?? filters.status}
              <button onClick={() => set("status", "all")} className="hover:text-rose-500">×</button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

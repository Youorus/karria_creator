"use client";

import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { Label } from "@/shared/components/ui/label";
import { Search, RotateCcw, Filter, ChevronDown, CreditCard } from "lucide-react";
import { UsageFilters, SubscriptionPlan, FEATURE_CODE_LABELS, UsageFiltersConfig, getPlanDisplayName } from "../types";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/shared/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/components/ui/select";

interface UsageFiltersViewProps {
  filters: UsageFilters;
  config: UsageFiltersConfig | undefined;
  plans: SubscriptionPlan[] | undefined;
  onFiltersChange: (filters: UsageFilters) => void;
  onReset: () => void;
}

export function UsageFiltersView({ filters, config, plans, onFiltersChange, onReset }: UsageFiltersViewProps) {
  // Ensure we send undefined to Axios so it strips the key entirely for "All"
  const updateFilter = (key: keyof UsageFilters, value: any) => {
    const newValue = (value === "all" || value === "") ? undefined : value;
    onFiltersChange({ ...filters, [key]: newValue, page: 1 });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher par email..."
            value={filters.user_email || ""}
            onChange={(e) => updateFilter("user_email", e.target.value)}
            className="pl-9 bg-card/50"
          />
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none shrink-0">
          {/* Plan Filter */}
          <Select
            value={filters.plan_code || "all"}
            onValueChange={(val) => updateFilter("plan_code", val)}
          >
            <SelectTrigger className="w-[180px] h-10 gap-2 font-medium">
              <CreditCard className="h-4 w-4 text-muted-foreground shrink-0" />
              <SelectValue placeholder="Tous les segments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les segments</SelectItem>
              {config?.plan_codes.map((code) => (
                <SelectItem key={code} value={code}>
                  {getPlanDisplayName(code, plans)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Dynamic Features Filter */}
          <Select
            value={filters.feature_code || "all"}
            onValueChange={(val) => updateFilter("feature_code", val)}
          >
            <SelectTrigger className="w-[200px] h-10 font-medium">
              <SelectValue placeholder="Toutes les features" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les features</SelectItem>
              {config?.feature_codes.map((code) => (
                <SelectItem key={code} value={code}>
                  {FEATURE_CODE_LABELS[code] || code}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-10 gap-2 shrink-0 font-medium">
                <Filter className="h-4 w-4 text-muted-foreground" />
                Saturation
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 p-4 space-y-4" onCloseAutoFocus={(e) => e.preventDefault()}>
              <div className="space-y-4">
                <h4 className="font-bold text-sm">Seuils de saturation</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Minimum %</Label>
                    <Input 
                      type="number" 
                      placeholder="0"
                      value={filters.min_saturation ?? ""}
                      onChange={(e) => updateFilter("min_saturation", e.target.value)}
                      className="h-9 bg-muted/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Maximum %</Label>
                    <Input 
                      type="number" 
                      placeholder="100"
                      value={filters.max_saturation ?? ""}
                      onChange={(e) => updateFilter("max_saturation", e.target.value)}
                      className="h-9 bg-muted/30"
                    />
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="sm" onClick={onReset} className="h-10 gap-2 shrink-0 text-muted-foreground hover:text-foreground">
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

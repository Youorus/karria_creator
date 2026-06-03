"use client";

import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { Label } from "@/shared/components/ui/label";
import { Switch } from "@/shared/components/ui/switch";
import { Search, RotateCcw, SlidersHorizontal, ImageOff, Link2Off, EyeOff, Calendar, ChevronDown } from "lucide-react";
import { CompanyFilters } from "../types";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/shared/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/components/ui/select";

interface CompanyFiltersProps {
  filters: CompanyFilters;
  onFiltersChange: (filters: CompanyFilters) => void;
  onReset: () => void;
}

export function CompanyFiltersView({ filters, onFiltersChange, onReset }: CompanyFiltersProps) {
  const updateFilter = (key: keyof CompanyFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value, page: 1 });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher par nom ou description..."
            value={filters.q || ""}
            onChange={(e) => updateFilter("q", e.target.value)}
            className="pl-9"
          />
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-10 gap-2 shrink-0">
                <SlidersHorizontal className="h-4 w-4" />
                Filtres Qualité
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 p-4 space-y-4" onCloseAutoFocus={(e) => e.preventDefault()}>
              <div className="space-y-4">
                <h4 className="font-medium leading-none">Qualité des données</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ImageOff className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="no-logo" className="text-sm">Sans Logo</Label>
                    </div>
                    <Switch
                      id="no-logo"
                      checked={filters.has_logo === false}
                      onCheckedChange={(checked) => updateFilter("has_logo", checked ? false : undefined)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Link2Off className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="no-website" className="text-sm">Sans Site Web</Label>
                    </div>
                    <Switch
                      id="no-website"
                      checked={filters.has_website === false}
                      onCheckedChange={(checked) => updateFilter("has_website", checked ? false : undefined)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="inactive" className="text-sm">Inactifs uniquement</Label>
                    </div>
                    <Switch
                      id="inactive"
                      checked={filters.is_active === false}
                      onCheckedChange={(checked) => updateFilter("is_active", checked ? false : undefined)}
                    />
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-10 gap-2 shrink-0">
                <Calendar className="h-4 w-4" />
                Dates
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 p-4 space-y-4" onCloseAutoFocus={(e) => e.preventDefault()}>
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Créé entre</Label>
                  <div className="flex flex-col gap-2">
                    <Input
                      type="date"
                      value={filters.created_from || ""}
                      onChange={(e) => updateFilter("created_from", e.target.value)}
                      className="text-xs h-8"
                    />
                    <Input
                      type="date"
                      value={filters.created_to || ""}
                      onChange={(e) => updateFilter("created_to", e.target.value)}
                      className="text-xs h-8"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Modifié depuis</Label>
                  <Input
                    type="date"
                    value={filters.updated_from || ""}
                    onChange={(e) => updateFilter("updated_from", e.target.value)}
                    className="text-xs h-8"
                  />
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Select
            value={`${filters.sort_by}-${filters.sort_order}`}
            onValueChange={(val) => {
              const [by, order] = val.split("-") as [any, any];
              onFiltersChange({ ...filters, sort_by: by, sort_order: order, page: 1 });
            }}
          >
            <SelectTrigger className="w-[180px] h-10">
              <SelectValue placeholder="Trier par" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="created_at-desc">Plus récents</SelectItem>
              <SelectItem value="created_at-asc">Plus anciens</SelectItem>
              <SelectItem value="name-asc">Nom (A-Z)</SelectItem>
              <SelectItem value="name-desc">Nom (Z-A)</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="ghost" size="sm" onClick={onReset} className="h-10 gap-2 shrink-0">
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

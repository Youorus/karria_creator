"use client";

import { useState } from "react";
import { Plus, LayoutGrid, List, Search, Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { CreatorTable } from "@/features/creators/components/CreatorTable";
import { CreatorGrid } from "@/features/creators/components/CreatorGrid";
import { CreatorDeleteDialog } from "@/features/creators/components/CreatorDeleteDialog";
import { useCreators, useDeleteCreator } from "@/features/creators/hooks/use-creators";
import { CreatorFilters as CreatorFiltersType } from "@/features/creators/types";
import { Skeleton } from "@/shared/components/ui/skeleton";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";

export default function CreatorsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filters, setFilters] = useState<CreatorFiltersType>({
    page: 1,
    page_size: 12,
    search: "",
  });
  
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data: creatorsData, isLoading: isLoadingCreators } = useCreators(filters);
  const { mutate: deleteCreator, isPending: isDeleting } = useDeleteCreator();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, search: e.target.value, page: 1 }));
  };

  const handleStatusChange = (value: string) => {
    setFilters(prev => ({ 
      ...prev, 
      status: value === "all" ? undefined : (value as any),
      page: 1 
    }));
  };

  const handleDeleteConfirm = () => {
    if (deleteId) {
      deleteCreator(deleteId, {
        onSuccess: () => setDeleteId(null),
      });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Action Bar */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Rechercher un créateur..." 
              value={filters.search}
              onChange={handleSearchChange}
              className="pl-10 h-10 bg-card border-border"
            />
          </div>
          <div className="flex items-center gap-2">
            <Tabs value={view} onValueChange={(v) => setView(v as any)} className="hidden sm:block">
              <TabsList className="bg-card border border-border h-10">
                <TabsTrigger value="grid" className="h-8 w-8 p-0">
                  <LayoutGrid className="h-4 w-4" />
                </TabsTrigger>
                <TabsTrigger value="list" className="h-8 w-8 p-0">
                  <List className="h-4 w-4" />
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <Link href="/creators/create">
              <Button className="h-10 px-4 glow-primary">
                <Plus className="mr-2 h-4 w-4" /> Ajouter un créateur
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-[160px] h-9 bg-card border-border">
              <SelectValue placeholder="Plateforme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes plateformes</SelectItem>
              <SelectItem value="tiktok">TikTok</SelectItem>
              <SelectItem value="instagram">Instagram</SelectItem>
              <SelectItem value="facebook">Facebook</SelectItem>
              <SelectItem value="youtube">YouTube</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filters.status || "all"} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-[160px] h-9 bg-card border-border">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="PAUSED">Contacté</SelectItem>
              <SelectItem value="PENDING">En attente</SelectItem>
              <SelectItem value="ACTIVE">Onboardé</SelectItem>
              <SelectItem value="DISABLED">Refusé</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger className="w-[160px] h-9 bg-card border-border">
              <SelectValue placeholder="Audience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes tailles</SelectItem>
              <SelectItem value="nano">Nano (&lt;10k)</SelectItem>
              <SelectItem value="micro">Micro (10k-50k)</SelectItem>
              <SelectItem value="macro">Macro (50k-500k)</SelectItem>
              <SelectItem value="mega">Mega (&gt;500k)</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="ghost" size="sm" className="text-muted-foreground ml-auto">
            <SlidersHorizontal className="h-4 w-4 mr-2" /> Plus de filtres
          </Button>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {isLoadingCreators ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-[300px] rounded-2xl bg-card border border-border animate-pulse" />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {view === "grid" ? (
              <CreatorGrid 
                creators={creatorsData?.results || []} 
                onDelete={setDeleteId} 
              />
            ) : (
              <CreatorTable 
                creators={creatorsData?.results || []} 
                onDelete={setDeleteId} 
              />
            )}

            {/* Pagination */}
            {creatorsData && creatorsData.total_pages > 1 && (
              <div className="flex items-center justify-center space-x-2 py-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFilters({ ...filters, page: (filters.page || 1) - 1 })}
                  disabled={filters.page === 1}
                >
                  Précédent
                </Button>
                <div className="text-sm font-medium px-4">
                  Page {filters.page} sur {creatorsData.total_pages}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFilters({ ...filters, page: (filters.page || 1) + 1 })}
                  disabled={filters.page === creatorsData.total_pages}
                >
                  Suivant
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <CreatorDeleteDialog
        isOpen={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
      />
    </div>
  );
}

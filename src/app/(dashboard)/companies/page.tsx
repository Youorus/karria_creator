"use client";

import { useState } from "react";
import { Plus, LayoutDashboard, Database, Building2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/shared/components/ui/dialog";
import { CompanyStats }   from "@/features/companies/components/CompanyStats";
import { CompanyCharts }  from "@/features/companies/components/CompanyCharts";
import { CompanyFiltersView } from "@/features/companies/components/CompanyFilters";
import { CompanyTable } from "@/features/companies/components/CompanyTable";
import { CompanyMobileCard } from "@/features/companies/components/CompanyMobileCard";
import { CompanyForm } from "@/features/companies/components/CompanyForm";
import { CompanyDeleteDialog } from "@/features/companies/components/CompanyDeleteDialog";
import { useCompanies, useCompanyAnalytics, useCreateCompany, useUpdateCompany, useDeleteCompany } from "@/features/companies/hooks/use-companies";
import { Company, CompanyFilters } from "@/features/companies/types";

export default function CompaniesPage() {
  const [filters, setFilters] = useState<CompanyFilters>({
    page: 1,
    page_size: 10,
    sort_by: "created_at",
    sort_order: "desc",
  });

  const { data: analytics, isLoading: isAnalyticsLoading } = useCompanyAnalytics();
  const { data: companiesData, isLoading: isCompaniesLoading } = useCompanies(filters);
  const createMutation = useCreateCompany();
  const updateMutation = useUpdateCompany();
  const deleteMutation = useDeleteCompany();

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [deletingCompanyId, setDeletingCompanyId] = useState<string | null>(null);

  const resetFilters = () => {
    setFilters({
      page: 1,
      page_size: 10,
      sort_by: "created_at",
      sort_order: "desc",
    });
  };

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 md:p-8 animate-in fade-in duration-700">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-slate-700/60 p-6 md:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20 mb-2">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Live Management
            </Badge>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
              Annuaire <span className="text-gradient-karria">Entreprises</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              Gérez le référentiel des entreprises partenaires, recruteurs et clients de la plateforme.
            </p>
          </div>

          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="glow-primary gap-2 w-full sm:w-auto">
                <Plus className="h-5 w-5" />
                Ajouter une entreprise
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Nouvelle Entreprise</DialogTitle>
                <DialogDescription>
                  Ajoutez une nouvelle fiche entreprise au référentiel Karria.
                </DialogDescription>
              </DialogHeader>
              <CompanyForm 
                onSubmit={(values) => {
                  createMutation.mutate(values, {
                    onSuccess: () => setIsCreateDialogOpen(false),
                  });
                }}
                isLoading={createMutation.isPending}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Main Content with Tabs */}
      <Tabs defaultValue="explorer" className="w-full space-y-6">
        <TabsList className="bg-card border border-border h-11 sm:h-12 p-1 flex w-full max-w-md">
          <TabsTrigger value="overview" className="flex-1 flex items-center justify-center gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <LayoutDashboard className="h-4 w-4 shrink-0" />
            <span className="text-[10px] sm:text-sm">Vue d&apos;ensemble</span>
          </TabsTrigger>
          <TabsTrigger value="explorer" className="flex-1 flex items-center justify-center gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Database className="h-4 w-4 shrink-0" />
            <span className="text-[10px] sm:text-sm">Explorateur</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200">
          <div className="space-y-6">
            <CompanyStats analytics={analytics} isLoading={isAnalyticsLoading} />
            <CompanyCharts analytics={analytics} isLoading={isAnalyticsLoading} />
          </div>
        </TabsContent>

        <TabsContent value="explorer" className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200 space-y-6">
          <div className="bg-card/40 backdrop-blur-sm border rounded-xl p-4 sm:p-6 space-y-6">
            <CompanyFiltersView 
              filters={filters} 
              onFiltersChange={setFilters} 
              onReset={resetFilters} 
            />

            <div className="space-y-4">
              <div className="hidden sm:block">
                <CompanyTable 
                  companies={companiesData?.results || []} 
                  onEdit={setEditingCompany}
                  onDelete={setDeletingCompanyId}
                  onView={(id) => console.log("View", id)}
                />
              </div>

              <div className="sm:hidden grid grid-cols-1 gap-4">
                {isCompaniesLoading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="h-32 rounded-xl bg-muted animate-pulse" />
                  ))
                ) : (companiesData?.results || []).length === 0 ? (
                  <div className="h-32 flex items-center justify-center text-muted-foreground border border-dashed rounded-xl">
                    Aucune entreprise trouvée
                  </div>
                ) : (
                  companiesData?.results?.map((company: Company) => (
                    <CompanyMobileCard 
                      key={company.id} 
                      company={company}
                      onEdit={setEditingCompany}
                      onDelete={setDeletingCompanyId}
                      onView={(id) => console.log("View", id)}
                    />
                  ))
                )}
              </div>
              
              {/* Pagination Placeholder */}
              <div className="flex items-center justify-between pt-4">
                <p className="text-xs text-muted-foreground">
                  Affichage de {companiesData?.results?.length || 0} sur {companiesData?.count || 0} entreprises
                </p>
                <div className="flex gap-2">
                   <Button 
                    variant="outline" 
                    size="sm" 
                    disabled={filters.page === 1}
                    onClick={() => setFilters(prev => ({ ...prev, page: (prev.page || 1) - 1 }))}
                  >
                    Précédent
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled={!companiesData?.next}
                    onClick={() => setFilters(prev => ({ ...prev, page: (prev.page || 1) + 1 }))}
                  >
                    Suivant
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <Dialog open={!!editingCompany} onOpenChange={(open) => !open && setEditingCompany(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Modifier l&apos;entreprise</DialogTitle>
            <DialogDescription>
              Mettez à jour les informations de {editingCompany?.name}.
            </DialogDescription>
          </DialogHeader>
          {editingCompany && (
            <CompanyForm 
              initialValues={{
                ...editingCompany,
                description: editingCompany.description || undefined,
                logo: editingCompany.logo || undefined,
                website: editingCompany.website || undefined,
              }}
              onSubmit={(values) => {
                updateMutation.mutate({ id: editingCompany.id, data: values }, {
                  onSuccess: () => setEditingCompany(null),
                });
              }}
              isLoading={updateMutation.isPending}
            />
          )}
        </DialogContent>
      </Dialog>

      <CompanyDeleteDialog 
        isOpen={!!deletingCompanyId}
        onClose={() => setDeletingCompanyId(null)}
        onConfirm={() => {
          if (deletingCompanyId) {
            deleteMutation.mutate(deletingCompanyId, {
              onSuccess: () => setDeletingCompanyId(null),
            });
          }
        }}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}

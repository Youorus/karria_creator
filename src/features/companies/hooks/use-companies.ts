import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import companiesService from "../services/companies.service";
import { CompanyFilters, CompanyCreateInput, CompanyUpdateInput } from "../types";
import { toast } from "sonner";
import { showApiErrorToast } from "@/shared/errors/api-error";

export const COMPANIES_KEYS = {
  all: ["companies"] as const,
  analytics: ["companies", "analytics"] as const,
  lists: () => [...COMPANIES_KEYS.all, "list"] as const,
  list: (filters: CompanyFilters) => [...COMPANIES_KEYS.lists(), filters] as const,
  details: () => [...COMPANIES_KEYS.all, "detail"] as const,
  detail: (id: string) => [...COMPANIES_KEYS.details(), id] as const,
};

export function useCompanyAnalytics() {
  return useQuery({
    queryKey: COMPANIES_KEYS.analytics,
    queryFn: companiesService.getAnalytics,
    staleTime: 60_000,
    retry: false,
  });
}

export function useCompanies(filters: CompanyFilters = {}) {
  return useQuery({
    queryKey: COMPANIES_KEYS.list(filters),
    queryFn: () => companiesService.getAll(filters),
    staleTime: 60_000,
    retry: false,
  });
}

export function useCompany(id: string) {
  return useQuery({
    queryKey: COMPANIES_KEYS.detail(id),
    queryFn: () => companiesService.getById(id),
    enabled: !!id,
    retry: false,
  });
}

export function useCreateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CompanyCreateInput) => companiesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMPANIES_KEYS.lists() });
      queryClient.invalidateQueries({ queryKey: COMPANIES_KEYS.analytics });
      toast.success("Entreprise créée avec succès");
    },
    onError: showApiErrorToast,
  });
}

export function useUpdateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CompanyUpdateInput }) =>
      companiesService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: COMPANIES_KEYS.lists() });
      queryClient.invalidateQueries({ queryKey: COMPANIES_KEYS.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: COMPANIES_KEYS.analytics });
      toast.success("Entreprise mise à jour avec succès");
    },
    onError: showApiErrorToast,
  });
}

export function useDeleteCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => companiesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMPANIES_KEYS.lists() });
      queryClient.invalidateQueries({ queryKey: COMPANIES_KEYS.analytics });
      toast.success("Entreprise supprimée avec succès");
    },
    onError: showApiErrorToast,
  });
}

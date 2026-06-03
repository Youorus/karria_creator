import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import userUsageService from "../services/user-usage.service";
import { UsageFilters, UpdateUsageInput, AnalyticsParams } from "../types";
import { toast } from "sonner";
import { showApiErrorToast } from "@/shared/errors/api-error";

export const USAGE_KEYS = {
  all: ["user-usage"] as const,
  plans: ["user-usage", "plans"] as const,
  analytics: (params: AnalyticsParams) => ["user-usage", "analytics", params] as const,
  config: ["user-usage", "config"] as const,
  explorer: (filters: UsageFilters) => ["user-usage", "explorer", filters] as const,
};

export function useUsageFiltersConfig() {
  return useQuery({
    queryKey: USAGE_KEYS.config,
    queryFn: userUsageService.getFiltersConfig,
    staleTime: 600_000,
    retry: false,
  });
}

export function useSubscriptionPlans() {
  return useQuery({
    queryKey: USAGE_KEYS.plans,
    queryFn: async () => {
      const plans = await userUsageService.getPlans();
      // React Query v5 forbids returning undefined — always return an array
      return plans ?? [];
    },
    staleTime: 300_000,
    retry: false,
  });
}

export function useUsageAnalytics(params: AnalyticsParams = {}) {
  return useQuery({
    queryKey: USAGE_KEYS.analytics(params),
    queryFn: () => userUsageService.getAnalytics(params),
    staleTime: 60_000,
    retry: false,
  });
}

export function useUsageExplorer(filters: UsageFilters = {}) {
  return useQuery({
    queryKey: USAGE_KEYS.explorer(filters),
    queryFn: () => userUsageService.getExplorer(filters),
    staleTime: 60_000,
    retry: false,
  });
}

export function useUpdateUsage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateUsageInput }) =>
      userUsageService.updateUsage(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USAGE_KEYS.all });
      toast.success("Consommation mise à jour avec succès");
    },
    onError: showApiErrorToast,
  });
}

export function useResetUsage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => userUsageService.resetUsage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USAGE_KEYS.all });
      toast.success("Quota réinitialisé avec succès");
    },
    onError: showApiErrorToast,
  });
}

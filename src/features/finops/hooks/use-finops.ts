import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { finopsService } from "../services/finops.service";
import { showApiErrorToast } from "@/shared/errors/api-error";
import { toast } from "sonner";
import type { AnalyticsParams, CostEventsParams, FinOpsSettings } from "../types";

export const FINOPS_KEYS = {
  all: ["finops"] as const,
  overview: (p?: AnalyticsParams) => [...FINOPS_KEYS.all, "overview", p] as const,
  dailyCosts: (p?: AnalyticsParams) => [...FINOPS_KEYS.all, "daily-costs", p] as const,
  byFeature: (p?: AnalyticsParams) => [...FINOPS_KEYS.all, "by-feature", p] as const,
  topUsers: (limit: number, p?: AnalyticsParams) => [...FINOPS_KEYS.all, "top-users", limit, p] as const,
  events: (params: CostEventsParams) => [...FINOPS_KEYS.all, "events", params] as const,
  settings: () => [...FINOPS_KEYS.all, "settings"] as const,
};

export const useFinOpsOverview = (params?: AnalyticsParams) =>
  useQuery({
    queryKey: FINOPS_KEYS.overview(params),
    queryFn: () => finopsService.getOverview(params),
    staleTime: 60_000,
    retry: false,
  });

export const useFinOpsDailyCosts = (params?: AnalyticsParams) =>
  useQuery({
    queryKey: FINOPS_KEYS.dailyCosts(params),
    queryFn: () => finopsService.getDailyCosts(params),
    staleTime: 60_000,
    retry: false,
  });

export const useFinOpsByFeature = (params?: AnalyticsParams) =>
  useQuery({
    queryKey: FINOPS_KEYS.byFeature(params),
    queryFn: () => finopsService.getCostByFeature(params),
    staleTime: 60_000,
    retry: false,
  });

export const useFinOpsTopUsers = (limit = 50, params?: AnalyticsParams) =>
  useQuery({
    queryKey: FINOPS_KEYS.topUsers(limit, params),
    queryFn: () => finopsService.getTopUsers(limit, params),
    staleTime: 60_000,
    retry: false,
  });

export const useFinOpsCostEvents = (params: CostEventsParams) =>
  useQuery({
    queryKey: FINOPS_KEYS.events(params),
    queryFn: () => finopsService.getCostEvents(params),
    staleTime: 30_000,
    retry: false,
  });

export const useDeleteCostEvent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: finopsService.deleteCostEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: FINOPS_KEYS.all });
      toast.success("Événement supprimé");
    },
    onError: showApiErrorToast,
  });
};

export const usePurgeEvents = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: finopsService.purgeEvents,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: FINOPS_KEYS.all });
      toast.success(`${data.deleted_count} événements supprimés`);
    },
    onError: showApiErrorToast,
  });
};

export const useFinOpsSettings = () =>
  useQuery({
    queryKey: FINOPS_KEYS.settings(),
    queryFn: finopsService.getSettings,
    retry: false,
  });

export const useUpdateFinOpsSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settings: Partial<FinOpsSettings>) =>
      finopsService.updateSettings(settings),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: FINOPS_KEYS.settings() });
      toast.success("Paramètres sauvegardés");
    },
    onError: showApiErrorToast,
  });
};

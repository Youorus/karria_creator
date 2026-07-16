import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import affiliateService from "../services/affiliate.service";
import { AffiliateFilters, UpdateAffiliateInput, ProcessPayoutInput } from "../types";
import { toast } from "sonner";
import { showApiErrorToast } from "@/shared/errors/api-error";

export const AFFILIATE_KEYS = {
  all:          ["creator-affiliates"] as const,
  overview:     () => [...AFFILIATE_KEYS.all, "overview"] as const,
  top:          (limit: number) => [...AFFILIATE_KEYS.all, "top", limit] as const,
  lists:        () => [...AFFILIATE_KEYS.all, "list"] as const,
  list:         (f: AffiliateFilters) => [...AFFILIATE_KEYS.lists(), f] as const,
  detail:       (id: string) => [...AFFILIATE_KEYS.all, "detail", id] as const,
};

export function useAffiliateOverview() {
  return useQuery({
    queryKey: AFFILIATE_KEYS.overview(),
    queryFn:  affiliateService.getOverview,
    staleTime: 60_000,
    retry: false,
  });
}

export function useTopAffiliates(limit = 10) {
  return useQuery({
    queryKey: AFFILIATE_KEYS.top(limit),
    queryFn:  () => affiliateService.getTopPerformers(limit),
    staleTime: 60_000,
    retry: false,
  });
}

export function useAffiliates(filters: AffiliateFilters = {}) {
  return useQuery({
    queryKey: AFFILIATE_KEYS.list(filters),
    queryFn:  () => affiliateService.getAll(filters),
    staleTime: 60_000,
    retry: false,
  });
}

export function useAffiliate(id: string) {
  return useQuery({
    queryKey: AFFILIATE_KEYS.detail(id),
    queryFn:  () => affiliateService.getById(id),
    enabled: !!id,
    retry: false,
  });
}

export function useUpdateAffiliate() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateAffiliateInput }) =>
      affiliateService.update(id, input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: AFFILIATE_KEYS.all });
      toast.success("Affilié mis à jour");
    },
    onError: showApiErrorToast,
  });
}

export function useProcessPayout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: ProcessPayoutInput }) =>
      affiliateService.processPayout(id, input),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: AFFILIATE_KEYS.all });
      toast.success(`Paiement de ${data.amount_eur.toFixed(2)}€ traité — réf. ${data.reference}`);
    },
    onError: showApiErrorToast,
  });
}

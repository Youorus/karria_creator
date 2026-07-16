import apiClient from "@/shared/services/api-client";
import { PaginatedResponse } from "@/shared/types/api";
import {
  AffiliateRecord,
  AffiliateOverview,
  AffiliateFilters,
  UpdateAffiliateInput,
  ProcessPayoutInput,
  ProcessPayoutResult,
} from "../types";

const affiliateService = {
  getOverview: async (): Promise<AffiliateOverview> => {
    const { data } = await apiClient.get<AffiliateOverview>(
      "/creator-affiliates/analytics/overview"
    );
    return data;
  },

  getTopPerformers: async (limit = 10): Promise<AffiliateRecord[]> => {
    const { data } = await apiClient.get<AffiliateRecord[]>(
      "/creator-affiliates/analytics/top-performers",
      { params: { limit } }
    );
    return Array.isArray(data) ? data : [];
  },

  getAll: async (filters: AffiliateFilters = {}): Promise<PaginatedResponse<AffiliateRecord>> => {
    const { data } = await apiClient.get<PaginatedResponse<AffiliateRecord>>(
      "/creator-affiliates/",
      { params: filters }
    );
    return data;
  },

  getById: async (id: string): Promise<AffiliateRecord> => {
    const { data } = await apiClient.get<AffiliateRecord>(`/creator-affiliates/${id}`);
    return data;
  },

  update: async (id: string, input: UpdateAffiliateInput): Promise<AffiliateRecord> => {
    const { data } = await apiClient.patch<AffiliateRecord>(`/creator-affiliates/${id}`, input);
    return data;
  },

  processPayout: async (id: string, input: ProcessPayoutInput): Promise<ProcessPayoutResult> => {
    const { data } = await apiClient.post<ProcessPayoutResult>(
      `/creator-affiliates/${id}/payout`,
      input
    );
    return data;
  },
};

export default affiliateService;

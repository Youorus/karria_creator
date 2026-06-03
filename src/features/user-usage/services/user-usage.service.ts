import apiClient from "@/shared/services/api-client";
import { UserUsageAnalytics, UsageRecord, UsageFilters, UpdateUsageInput, SubscriptionPlan, UsageFiltersConfig, AnalyticsParams } from "../types";
import { PaginatedResponse } from "@/shared/types/api";

const userUsageService = {
  getFiltersConfig: async (): Promise<UsageFiltersConfig> => {
    const { data } = await apiClient.get<UsageFiltersConfig>("/user-usage/filters-config");
    return data;
  },

  getPlans: async (): Promise<SubscriptionPlan[]> => {
    const { data } = await apiClient.get("/subscription-plans/");
    // Handle both paginated {results:[]} and direct array responses
    if (Array.isArray(data)) return data;
    return (data?.results ?? []) as SubscriptionPlan[];
  },

  getAnalytics: async (params: AnalyticsParams = {}): Promise<UserUsageAnalytics> => {
    const { data } = await apiClient.get<UserUsageAnalytics>("/user-usage/analytics/overview", {
      params,
    });
    return data;
  },

  getExplorer: async (filters: UsageFilters = {}): Promise<PaginatedResponse<UsageRecord>> => {
    const { data } = await apiClient.get<PaginatedResponse<UsageRecord>>("/user-usage/explorer", {
      params: filters,
    });
    return data;
  },

  updateUsage: async (id: string, input: UpdateUsageInput): Promise<UsageRecord> => {
    const { data } = await apiClient.patch<UsageRecord>(`/user-usage/${id}`, input);
    return data;
  },

  resetUsage: async (id: string): Promise<UsageRecord> => {
    const { data } = await apiClient.post<UsageRecord>(`/user-usage/${id}/reset`);
    return data;
  },
};

export default userUsageService;

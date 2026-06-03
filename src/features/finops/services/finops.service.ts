import apiClient from "@/shared/services/api-client";
import type {
  AnalyticsParams,
  CostEventsParams,
  PaginatedCostEvents,
  FinOpsOverview,
  DailyCostData,
  CostByFeatureItem,
  TopUser,
  FinOpsSettings,
  SimulationInput,
  SimulationResult,
} from "../types";

export const finopsService = {
  getOverview: async (params?: AnalyticsParams): Promise<FinOpsOverview> => {
    const response = await apiClient.get("/finops/analytics/overview/", { params });
    return response.data;
  },

  getDailyCosts: async (params?: AnalyticsParams): Promise<DailyCostData[]> => {
    const response = await apiClient.get("/finops/analytics/daily-costs/", { params });
    return response.data;
  },

  getCostByFeature: async (params?: AnalyticsParams): Promise<CostByFeatureItem[]> => {
    const response = await apiClient.get("/finops/analytics/by-feature/", { params });
    return response.data;
  },

  getTopUsers: async (limit = 50, params?: AnalyticsParams): Promise<TopUser[]> => {
    const response = await apiClient.get("/finops/analytics/top-users/", { params: { limit, ...params } });
    return response.data;
  },

  getCostEvents: async (params: CostEventsParams): Promise<PaginatedCostEvents> => {
    const response = await apiClient.get("/finops/events/", { params });
    return response.data;
  },

  deleteCostEvent: async (id: string): Promise<void> => {
    await apiClient.delete(`/finops/events/${id}/`);
  },

  purgeEvents: async (date_before: string): Promise<{ deleted_count: number }> => {
    const response = await apiClient.delete("/finops/events/purge/", { params: { date_before } });
    return response.data;
  },

  getSettings: async (): Promise<FinOpsSettings> => {
    const response = await apiClient.get("/finops/settings/");
    return response.data;
  },

  updateSettings: async (settings: Partial<FinOpsSettings>): Promise<FinOpsSettings> => {
    const response = await apiClient.put("/finops/settings/", settings);
    return response.data;
  },

  simulate(input: SimulationInput): SimulationResult {
    const premium = input.total_users * (input.premium_pct / 100);
    const revenue = premium * input.price;
    const variable = input.total_users * input.ai_cost;
    const fixed = input.infra;
    const profit = revenue - variable - fixed;
    const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
    const marginPerUser = input.price - input.ai_cost;
    const breakeven =
      marginPerUser > 0
        ? Math.ceil(fixed / marginPerUser / (input.premium_pct / 100))
        : Infinity;
    return { revenue, variable, fixed, profit, margin, breakeven, premium };
  },
};

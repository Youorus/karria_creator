import apiClient from "@/shared/services/api-client";
import { Company, CompanyAnalyticsOverview, CompanyFilters, CompanyCreateInput, CompanyUpdateInput } from "../types";
import { PaginatedResponse } from "@/shared/types/api";

const companiesService = {
  getAnalytics: async (): Promise<CompanyAnalyticsOverview> => {
    const { data } = await apiClient.get<CompanyAnalyticsOverview>("/companies/analytics/overview");
    return data;
  },

  getAll: async (filters: CompanyFilters = {}): Promise<PaginatedResponse<Company>> => {
    const { data } = await apiClient.get<PaginatedResponse<Company>>("/companies/", {
      params: filters,
    });
    return data;
  },

  getById: async (id: string): Promise<Company> => {
    const { data } = await apiClient.get<Company>(`/companies/${id}`);
    return data;
  },

  create: async (company: CompanyCreateInput): Promise<Company> => {
    const { data } = await apiClient.post<Company>("/companies/", company);
    return data;
  },

  update: async (id: string, company: CompanyUpdateInput): Promise<Company> => {
    const { data } = await apiClient.patch<Company>(`/companies/${id}`, company);
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/companies/${id}`);
  },
};

export default companiesService;

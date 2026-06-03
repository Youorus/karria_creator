import { PaginatedResponse } from "@/shared/types/api";

export interface Company {
  id: string;
  name: string;
  description: string | null;
  logo: string | null;
  website: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CompanyAnalyticsOverview {
  total_companies: number;
  with_logo_pct: number;
  with_website_pct: number;
  new_last_30_days: number;
  updated_last_7_days: number;
  // Chart data (returned by backend, optional for graceful fallback)
  monthly_registrations?: Array<{ month: string; count: number }>;
  status_distribution?: { active: number; inactive: number };
}

export interface CompanyFilters {
  q?: string;
  has_logo?: boolean;
  has_website?: boolean;
  is_active?: boolean;
  created_from?: string;
  created_to?: string;
  updated_from?: string;
  sort_by?: "created_at" | "name";
  sort_order?: "asc" | "desc";
  page?: number;
  page_size?: number;
}

export type CompanyCreateInput = Pick<Company, "name"> & Partial<Pick<Company, "description" | "logo" | "website" | "is_active">>;
export type CompanyUpdateInput = Partial<CompanyCreateInput>;

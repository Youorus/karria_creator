import { PaginatedResponse } from "@/shared/types/api";

// ─── Enums (aligned with backend constants.py) ──────────────────────────────
export type AffiliateStatus = "ACTIVE" | "INACTIVE" | "PENDING" | "SUSPENDED";

export const AFFILIATE_STATUS_LABELS: Record<AffiliateStatus, string> = {
  ACTIVE:    "Actif",
  INACTIVE:  "Inactif",
  PENDING:   "En attente",
  SUSPENDED: "Suspendu",
};

export const AFFILIATE_STATUS_COLORS: Record<AffiliateStatus, string> = {
  ACTIVE:    "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  INACTIVE:  "bg-slate-500/10 text-slate-400 border-slate-500/20",
  PENDING:   "bg-amber-500/10 text-amber-500 border-amber-500/20",
  SUSPENDED: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

// ─── Core models ─────────────────────────────────────────────────────────────
export interface AffiliateRecord {
  id: string;
  creator_id: string;
  creator_email: string;
  first_name: string | null;
  last_name: string | null;
  promo_code: string;
  status: AffiliateStatus;
  commission_rate: number;       // percentage: 10 = 10%

  // Performance
  total_clicks: number;
  total_conversions: number;
  conversion_rate: number;       // percentage

  // Financial
  total_earned_eur: number;
  pending_payout_eur: number;
  paid_payout_eur: number;

  last_activity: string | null;
  created_at: string;
}

export interface AffiliateOverview {
  total_affiliates: number;
  active_affiliates: number;
  total_clicks: number;
  total_conversions: number;
  avg_conversion_rate: number;
  total_commission_eur: number;
  pending_payout_eur: number;
  paid_payout_eur: number;
  daily_trend: Array<{
    date: string;
    clicks: number;
    conversions: number;
  }>;
}

// ─── Filters ─────────────────────────────────────────────────────────────────
export interface AffiliateFilters {
  search?: string;
  status?: AffiliateStatus | string;
  min_commission_rate?: number;
  max_commission_rate?: number;
  page?: number;
  page_size?: number;
  order_by?: string;
  order_direction?: "asc" | "desc";
}

// ─── Mutations ───────────────────────────────────────────────────────────────
export interface UpdateAffiliateInput {
  commission_rate?: number;
  status?: AffiliateStatus;
}

export interface ProcessPayoutInput {
  amount_eur: number;
  note?: string;
}

export interface ProcessPayoutResult {
  success: boolean;
  amount_eur: number;
  reference: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
export function getAffiliateDisplayName(record: Pick<AffiliateRecord, "first_name" | "last_name" | "creator_email">): string {
  const name = [record.first_name, record.last_name].filter(Boolean).join(" ");
  return name || record.creator_email;
}

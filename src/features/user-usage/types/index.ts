import { PaginatedResponse } from "@/shared/types/api";

export interface SubscriptionPlan {
  id: string;
  name: string;
  code: string;
  price_eur: number;
  features: Record<string, number>;
  is_active: boolean;
  created_at: string;
  color?: string; // Hex or HSL color for the plan
}

export interface FeatureStat {
  feature_code: string;
  total_volume: number;
  saturation_pct: number;
}

export interface UserUsageAnalytics {
  total_requests: number;
  active_users_count: number;
  avg_saturation: number;
  critical_quotas_count: number;
  top_consumers: Array<{
    email: string;
    total_used: number;
    plan_code: string | null;
  }>;
  tier_distribution: Record<string, number>;
  feature_stats: FeatureStat[];
  daily_trend: Array<{
    date: string;
    count: number;
  }>;
}

export interface AnalyticsParams {
  date_from?: string;
  date_to?: string;
}

export interface UsageRecord {
  id: number;
  user_id: number;
  user_email: string;
  first_name: string | null;
  last_name: string | null;
  feature_code: string;
  used: number;
  limit: number;
  saturation_rate: number;
  updated_at: string;
  plan_code?: string | null; 
}

export interface UsageFilters {
  user_email?: string;
  feature_code?: string;
  plan_code?: string;
  min_saturation?: number;
  max_saturation?: number;
  page?: number;
  page_size?: number;
  order_by?: string;
  order_direction?: "asc" | "desc";
}

export interface UpdateUsageInput {
  used: number;
}

export interface UsageFiltersConfig {
  plan_codes: string[];
  feature_codes: string[];
}

export const FEATURE_CODE_LABELS: Record<string, string> = {
  ai_coaching: "Coaching IA",
  cv_generation_targeted: "Génération CV (Ciblé)",
  cv_generation_generic: "Génération CV (Générique)",
  profile_photo_generation: "Photo de Profil",
  job_matches_visible: "Matching Offres",
};

// Ordered palette — index matches position of plan in the plans array (no hardcoded codes)
const PLAN_PALETTE = [
  "hsl(215 20% 55%)",   // index 0
  "hsl(210 100% 50%)",  // index 1
  "hsl(262 83% 58%)",   // index 2
  "hsl(160 84% 39%)",   // index 3
  "hsl(45  93% 47%)",   // index 4
  "hsl(25  95% 53%)",   // index 5
];

/**
 * Resolves a human-readable display name for a plan_code.
 * The DB (plans array) is the SINGLE source of truth — no hardcoded codes.
 * Fallback: prettify the raw code ("karria_pro_monthly" → "Karria Pro Monthly").
 */
export function getPlanDisplayName(
  code: string | undefined | null,
  plans: SubscriptionPlan[] | undefined
): string {
  if (!code) return "—";
  const plan = plans?.find((p) => p.code === code);
  if (plan) return plan.name;
  // Last resort: prettify the raw code
  return code.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

/**
 * Returns a stable color for a plan_code based on its position in the plans array.
 * Uses plan.color if the backend provides one, otherwise falls back to PLAN_PALETTE.
 */
export function getPlanColor(
  code: string | undefined | null,
  plans: SubscriptionPlan[] | undefined
): string {
  if (!code) return PLAN_PALETTE[0];
  const idx = plans?.findIndex((p) => p.code === code) ?? -1;
  if (idx >= 0) {
    const plan = plans![idx];
    if (plan.color) return plan.color;
    return PLAN_PALETTE[idx % PLAN_PALETTE.length];
  }
  return PLAN_PALETTE[1];
}

/**
 * Returns true if the given plan_code belongs to a free (price=0) plan.
 * Uses the plans array — never hardcodes "free".
 */
export function isPlanFree(
  code: string | undefined | null,
  plans: SubscriptionPlan[] | undefined
): boolean {
  if (!code) return true;
  const plan = plans?.find((p) => p.code === code);
  if (plan) return plan.price_eur === 0;
  return false; // unknown plan → treat as paid by default
}

// ─── Feature keys (exact backend enum values) ──────────────────────────────
export type FeatureKey =
  | "coaching"
  | "cv_analysis"
  | "cv_generation"
  | "matching"
  | "image_generation"
  | "embeddings"
  | "transcription"
  | "storage"
  | "infra";

// ─── Provider keys (exact backend enum values) ─────────────────────────────
export type ProviderKey =
  | "openai"
  | "gemini"
  | "elevenlabs"
  | "pdf_engine"
  | "qdrant"
  | "s3"
  | "postgresql"
  | "redis";

// ─── Human-readable labels ──────────────────────────────────────────────────
export const FEATURE_LABELS: Record<FeatureKey, string> = {
  coaching:         "Coaching IA",
  cv_analysis:      "Analyse CV",
  cv_generation:    "Génération PDF",
  matching:         "Matching Score",
  image_generation: "Génération Image",
  embeddings:       "Embeddings",
  transcription:    "Transcription Audio",
  storage:          "Stockage S3",
  infra:            "Infrastructure",
};

export const FEATURE_SUBTITLES: Record<FeatureKey, string> = {
  coaching:         "Gemini + ElevenLabs",
  cv_analysis:      "Extraction Gemini",
  cv_generation:    "Rendu PDF Engine",
  matching:         "Local via Qdrant",
  image_generation: "Gemini Photos",
  embeddings:       "OpenAI",
  transcription:    "Whisper OpenAI",
  storage:          "Fichiers & Datas",
  infra:            "Coûts fixes Serveurs/DB",
};

export const PROVIDER_LABELS: Record<ProviderKey, string> = {
  openai:     "OpenAI",
  gemini:     "Gemini",
  elevenlabs: "ElevenLabs",
  pdf_engine: "PDF Engine",
  qdrant:     "Qdrant",
  s3:         "AWS S3",
  postgresql: "PostgreSQL",
  redis:      "Redis",
};

// ─── Events ─────────────────────────────────────────────────────────────────
export interface CostEvent {
  id: string;
  user_id: string;
  user_email: string;
  feature: FeatureKey;
  provider: ProviderKey;
  tokens_used: number;
  cost_usd: number;
  cost_eur: number;
  created_at: string;
  metadata?: Record<string, unknown>;
}

export interface CostEventsParams {
  page?: number;
  page_size?: number;
  user_id?: string;
  feature?: string;
  provider?: string;
  date_from?: string;
  date_to?: string;
  search?: string;
}

export interface PaginatedCostEvents {
  count: number;
  total_pages: number;
  next: string | null;
  previous: string | null;
  results: CostEvent[];
}

// ─── Analytics ──────────────────────────────────────────────────────────────
export interface FinOpsOverview {
  total_cost_eur: number;
  estimated_revenue: number;
  gross_margin_pct: number;
  cost_per_user: number;
  total_requests: number;
  active_users: number;
}

export type DailyCostData = {
  date: string;
} & Record<ProviderKey, number>;

export interface CostByFeatureItem {
  feature: string;   // FeatureKey from backend, label applied on frontend
  cost_eur: number;
  pct: number;
}

export interface TopUser {
  user_id: string;
  user_email: string;
  total_cost_eur: number;
  total_requests: number;
  last_activity: string;
}

// ─── Settings ────────────────────────────────────────────────────────────────
export interface FinOpsSettings {
  // IA providers
  gemini_price_per_1k_tokens: number;
  openai_price_per_1k_tokens: number;
  elevenlabs_price_per_char: number;
  openai_embedding_price_per_1k: number;
  openai_whisper_price_per_min: number;
  // Génération
  pdf_render_price_per_unit: number;
  // Infrastructure (mensuel)
  monthly_infra_cost_render: number;
  monthly_infra_cost_qdrant: number;
  monthly_infra_cost_redis: number;
  storage_price_per_gb: number;
  // Économie
  eur_usd_rate: number;
  free_tier_monthly_budget: number;
  premium_tier_monthly_budget: number;
}

// ─── Analytics query params ──────────────────────────────────────────────────
export interface AnalyticsParams {
  date_from?: string;
  date_to?: string;
  granularity?: "day" | "week" | "month";
}

// ─── Simulator ───────────────────────────────────────────────────────────────
export interface SimulationInput {
  total_users: number;
  premium_pct: number;
  price: number;
  ai_cost: number;
  infra: number;
}

export interface SimulationResult {
  revenue: number;
  variable: number;
  fixed: number;
  profit: number;
  margin: number;
  breakeven: number;
  premium: number;
}

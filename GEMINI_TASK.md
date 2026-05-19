Tu es un expert Next.js / shadcn/ui / Tailwind CSS / React Query.
Tu vas connecter le frontend Karia Creator Space au backend FastAPI
et implémenter la totalité des vues du programme Creator Marketing de Karia.

Le backend est 100% terminé et fonctionnel. Voici ce qui existe :

MODULES BACKEND DISPONIBLES :
- auth          → POST /api/v1/auth/login, /refresh, /logout, GET /me
- users         → GET /api/v1/users/me, POST /email-verification-code, etc.
- social_accounts → CRUD complet + suivi contact + conversion créateur
- creator_affiliate → CRUD créateurs + commissions + payment claims + performance
- Rôles : USER, CREATOR, ADMIN, SUPER_ADMIN (champ role sur User)
- Auth : Bearer JWT (access_token + refresh_token)

---

## 🔍 ÉTAPE 0 — EXPLORATION OBLIGATOIRE (rien implémenter avant)

Explore INTÉGRALEMENT le projet :
- Liste récursivement tous les dossiers : src/ ou app/, components/, lib/, hooks/,
  public/, styles/
- Lis tailwind.config.ts et globals.css pour identifier les tokens Karia existants
- Identifie le fichier .env.local ou .env.example (variable NEXT_PUBLIC_API_URL)
- Identifie si un client API existe déjà (lib/api.ts, lib/axios.ts, etc.)
- Identifie le système d'auth front existant (next-auth, context, zustand, cookies ?)
- Identifie si React Query / TanStack Query est installé
- Identifie si recharts est installé
- Lis les composants KariaIcon.tsx et KariaFullLogo.tsx créés lors de la refonte design
- Identifie le layout principal existant (sidebar, header)
- Identifie toutes les pages déjà créées lors de la refonte précédente

Ne crée RIEN avant cette exploration complète.

---

## 🏗️ ÉTAPE 1 — TYPES TYPESCRIPT GLOBAUX

Crée lib/types/api.ts avec TOUS les types alignés exactement sur les schémas
backend Pydantic.

```typescript
// ─── AUTH ────────────────────────────────────────────────────────────────────
export interface TokenPair {
  access_token: string
  refresh_token: string
  token_type: string
  has_profile: boolean
}

export interface CurrentUserPayload {
  id: number
  email: string
  has_profile: boolean
  created_at: string | null
}

export interface UserRead {
  id: number
  email: string
  is_active: boolean
  is_email_verified: boolean
  role: UserRole
  has_password: boolean
  oauth_provider: string | null
  has_profile: boolean
  fcm_token: string | null
  push_provider: string | null
  push_platform: string | null
}

export type UserRole = "user" | "creator" | "admin" | "super_admin"

// ─── SOCIAL ACCOUNTS ─────────────────────────────────────────────────────────
export type SocialPlatform =
  | "tiktok" | "instagram" | "facebook"
  | "youtube" | "twitter" | "linkedin" | "other"

export type ContactStatus =
  | "pending" | "contacted" | "no_response"
  | "responded" | "agreed" | "refused" | "converted"

export type ContentQuality = "unreviewed" | "approved" | "rejected"

export interface SocialAccount {
  id: number
  platform: SocialPlatform
  handle: string
  display_name: string | null
  profile_url: string | null
  profile_picture_url: string | null
  bio: string | null
  niche: string | null
  country: string | null
  language: string | null
  followers_count: number
  following_count: number | null
  posts_count: number | null
  avg_views: number | null
  avg_likes: number | null
  avg_comments: number | null
  engagement_rate: string
  contact_status: ContactStatus
  content_quality: ContentQuality
  first_contacted_at: string | null
  last_contacted_at: string | null
  responded_at: string | null
  agreed_at: string | null
  contact_notes: string | null
  contacted_by_id: number | null
  creator_affiliate_id: number | null
  tags: string[] | null
  internal_notes: string | null
  is_archived: boolean
  created_at: string
  updated_at: string
}

export interface SocialAccountListResponse {
  items: SocialAccount[]
  total: number
  page: number
  per_page: number
}

export interface SocialAccountStats {
  total: number
  by_platform: Record<SocialPlatform, number>
  by_contact_status: Record<ContactStatus, number>
  by_content_quality: Record<ContentQuality, number>
  conversion_rate: number
  new_this_month: number
  contacted_this_month: number
  agreed_count: number
}

export interface ContactAttempt {
  id: number
  social_account_id: number
  contacted_by_id: number
  channel: string
  message_preview: string | null
  response_received: boolean
  response_notes: string | null
  attempted_at: string
  responded_at: string | null
}

// ─── CREATOR AFFILIATE ────────────────────────────────────────────────────────
export interface CreatorAffiliate {
  id: number
  user_id: number | null
  display_name: string
  legal_name: string | null
  email: string | null
  phone: string | null
  instagram_handle: string | null
  tiktok_handle: string | null
  youtube_handle: string | null
  website_url: string | null
  referral_code: string
  default_commission_percent: string
  default_reward_type: string
  default_reward_days: number
  default_reward_plan_code: string | null
  is_active: boolean
  is_verified: boolean
  starts_at: string | null
  ends_at: string | null
  max_redemptions: number | null
  notes: string | null
  total_clicks: number
  total_signups: number
  total_conversions: number
  total_gross_revenue: string
  total_commission_earned: string
  total_commission_paid: string
  stats: CreatorAffiliateStats | null
  created_at: string
  updated_at: string
}

export interface CreatorAffiliateStats {
  total_clicks: number
  total_signups: number
  total_conversions: number
  total_gross_revenue: string
  total_commission_earned: string
  total_commission_paid: string
}

export interface AffiliateCommission {
  id: number
  creator_affiliate_id: number
  referral_id: number
  referred_user_id: number
  product_id: string
  transaction_id: string
  event_type: string
  gross_amount: string
  currency: string
  commission_percent: string
  commission_amount: string
  status: CommissionStatus
  available_at: string | null
  approved_at: string | null
  paid_at: string | null
  cancelled_at: string | null
  created_at: string
}

export type CommissionStatus =
  | "pending" | "approved" | "paid" | "cancelled" | "refunded"

export interface PaymentClaim {
  id: number
  creator_affiliate_id: number
  amount_claimed: string
  currency: string
  status: PaymentClaimStatus
  payment_method: string | null
  payment_details: Record<string, string> | null
  admin_notes: string | null
  processed_at: string | null
  created_at: string
  updated_at: string
}

export type PaymentClaimStatus = "pending" | "approved" | "paid" | "rejected"

export interface PaymentSummaryResponse {
  commission_earned: string
  commission_paid: string
  commission_pending: string
  commission_approved: string
  total_to_claim: string
  currency: string
}

export interface PerformanceMonthData {
  month: string
  signups: number
  conversions: number
  gross_revenue: string
  commission_earned: string
}

export interface ApiError {
  code: "NOT_FOUND" | "SERVER_ERROR" | "NETWORK_ERROR" | "FORBIDDEN" | "UNAUTHORIZED" | "CONFLICT"
  message: string
  status: number
}
```

---

## 🏗️ ÉTAPE 2 — CLIENT HTTP CENTRALISÉ

### Fichier : lib/api/client.ts

```typescript
// Client HTTP centralisé pour Karia Creator Space
// - Injecte automatiquement le Bearer token
// - Gère les erreurs globalement (401 → logout, 403 → /unauthorized)
// - Throw ApiError typé pour chaque cas

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"

class KariaApiClient {
  private async request<T>(
    method: string,
    path: string,
    options?: {
      body?: unknown
      params?: Record<string, string | number | boolean | undefined>
    }
  ): Promise<T>
  // Méthodes : get<T>, post<T>, patch<T>, put<T>, delete<T>
  // Intercepteur token : lit depuis sessionStorage/localStorage "karia_access_token"
  // Intercepteur 401 : clear tokens + redirect /login
  // Intercepteur 403 : redirect /unauthorized
  // Intercepteur 404 : throw ApiError { code: "NOT_FOUND", status: 404 }
  // Intercepteur 500 : throw ApiError { code: "SERVER_ERROR", status: 500 }
  // Intercepteur network : throw ApiError { code: "NETWORK_ERROR", status: 0 }
}

export const apiClient = new KariaApiClient()
```

Implémentation complète de la classe avec toutes les méthodes et intercepteurs.

### Fichier : lib/api/auth.ts

```typescript
export const authApi = {
  login: (email: string, password: string) =>
    apiClient.post<TokenPair>("/api/v1/auth/login", { email, password }),

  logout: () =>
    apiClient.post<MessageResponse>("/api/v1/auth/logout"),

  refreshToken: (refresh_token: string) =>
    apiClient.post<AccessTokenPayload>("/api/v1/auth/refresh", { refresh_token }),

  getMe: () =>
    apiClient.get<CurrentUserPayload>("/api/v1/auth/me"),

  getUserMe: () =>
    apiClient.get<UserRead>("/api/v1/users/me"),

  checkEmail: (email: string) =>
    apiClient.get<EmailCheckResponse>("/api/v1/users/check-email", { email }),

  sendVerificationCode: (email: string) =>
    apiClient.post<MessageResponse>("/api/v1/users/email-verification-code", { email }),

  verifyEmailCode: (email: string, code: string) =>
    apiClient.post<CodeVerificationResponse>("/api/v1/users/verify-email-code", { email, code }),

  sendResetPasswordCode: (email: string) =>
    apiClient.post<MessageResponse>("/api/v1/users/reset-password-verification-code", { email }),

  verifyResetPasswordCode: (email: string, code: string) =>
    apiClient.post<CodeVerificationResponse>("/api/v1/users/verify-reset-password-code", { email, code }),

  updatePassword: (email: string, new_password: string) =>
    apiClient.post<MessageResponse>("/api/v1/users/update-password", { email, new_password }),
}
```

### Fichier : lib/api/social-accounts.ts

Implémente toutes les fonctions exactement alignées sur les endpoints backend :

```typescript
export const socialAccountsApi = {
  // CRUD
  list: (params: SocialAccountFilterParams) =>
    apiClient.get<SocialAccountListResponse>("/api/v1/social-accounts/", params),
  get: (id: number) =>
    apiClient.get<SocialAccount>(`/api/v1/social-accounts/${id}`),
  create: (data: SocialAccountCreateInput) =>
    apiClient.post<SocialAccount>("/api/v1/social-accounts/", data),
  update: (id: number, data: SocialAccountUpdateInput) =>
    apiClient.patch<SocialAccount>(`/api/v1/social-accounts/${id}`, data),
  archive: (id: number) =>
    apiClient.delete<void>(`/api/v1/social-accounts/${id}`),

  // Stats
  getStats: () =>
    apiClient.get<SocialAccountStats>("/api/v1/social-accounts/stats"),

  // Suivi contact
  updateContactStatus: (id: number, status: ContactStatus, notes?: string) =>
    apiClient.patch<SocialAccount>(`/api/v1/social-accounts/${id}/contact-status`, { status, notes }),
  addContactAttempt: (id: number, data: ContactAttemptCreateInput) =>
    apiClient.post<ContactAttempt>(`/api/v1/social-accounts/${id}/contact-attempts`, data),
  getContactAttempts: (id: number) =>
    apiClient.get<ContactAttempt[]>(`/api/v1/social-accounts/${id}/contact-attempts`),

  // Validation
  updateContentQuality: (id: number, quality: ContentQuality) =>
    apiClient.patch<SocialAccount>(`/api/v1/social-accounts/${id}/content-quality`, { quality }),

  // Conversion
  convertToCreator: (id: number, data: ConvertToCreatorInput) =>
    apiClient.post<CreatorAffiliate>(`/api/v1/social-accounts/${id}/convert-to-creator`, data),
}
```

Définis aussi tous les types d'input : SocialAccountFilterParams, SocialAccountCreateInput,
SocialAccountUpdateInput, ContactAttemptCreateInput, ConvertToCreatorInput.

### Fichier : lib/api/creator-affiliates.ts

```typescript
export const creatorAffiliatesApi = {
  // Admin
  list: () => apiClient.get<CreatorAffiliateListResponse>("/api/v1/creator-affiliates/"),
  get: (id: number) => apiClient.get<CreatorAffiliate>(`/api/v1/creator-affiliates/${id}`),
  create: (data: CreatorAffiliateCreateInput) =>
    apiClient.post<CreatorAffiliate>("/api/v1/creator-affiliates/", data),
  update: (id: number, data: CreatorAffiliateUpdateInput) =>
    apiClient.patch<CreatorAffiliate>(`/api/v1/creator-affiliates/${id}`, data),

  // Commissions admin
  getCommissions: (id: number, params?: CommissionFilterParams) =>
    apiClient.get<AffiliateCommissionListResponse>(
      `/api/v1/creator-affiliates/${id}/commissions`, params
    ),
  approveCommission: (commissionId: number) =>
    apiClient.post<AffiliateCommission>(
      `/api/v1/creator-affiliates/commissions/${commissionId}/approve`
    ),
  markCommissionPaid: (commissionId: number) =>
    apiClient.post<AffiliateCommission>(
      `/api/v1/creator-affiliates/commissions/${commissionId}/mark-paid`
    ),
  cancelCommission: (commissionId: number, reason?: string) =>
    apiClient.post<AffiliateCommission>(
      `/api/v1/creator-affiliates/commissions/${commissionId}/cancel`, { reason }
    ),

  // Payment summary admin
  getPaymentSummary: (id: number) =>
    apiClient.get<PaymentSummaryResponse>(
      `/api/v1/creator-affiliates/${id}/payment-summary`
    ),

  // Payment claims admin
  getAdminPaymentClaims: () =>
    apiClient.get<PaymentClaimListResponse>(
      "/api/v1/creator-affiliates/admin/payment-claims"
    ),
  updatePaymentClaim: (id: number, data: PaymentClaimUpdateInput) =>
    apiClient.patch<PaymentClaim>(
      `/api/v1/creator-affiliates/admin/payment-claims/${id}`, data
    ),

  // ME (espace créateur)
  getMyStats: () =>
    apiClient.get<AffiliateStatsResponse>("/api/v1/creator-affiliates/me/stats"),
  getMyCommissions: (params?: CommissionFilterParams) =>
    apiClient.get<AffiliateCommissionListResponse>(
      "/api/v1/creator-affiliates/me/commissions", params
    ),
  getMyPerformance: (params?: PerformanceFilterParams) =>
    apiClient.get<PerformanceResponse>("/api/v1/creator-affiliates/me/performance", params),
  submitPaymentClaim: (data: PaymentClaimCreateInput) =>
    apiClient.post<PaymentClaim>("/api/v1/creator-affiliates/me/payment-claim", data),
  getMyPaymentClaims: () =>
    apiClient.get<PaymentClaimListResponse>("/api/v1/creator-affiliates/me/payment-claims"),
  getMyReferralStatus: () =>
    apiClient.get<CreatorReferralStatusResponse>("/api/v1/creator-affiliates/me/referral"),
}
```

---

## 🏗️ ÉTAPE 3 — AUTHENTIFICATION FRONTEND

### Fichier : lib/auth/session.ts

Gestion des tokens en storage :
- Stockage : cookies js-cookie (karia_access_token, karia_refresh_token)
  avec options : sameSite strict, secure en production
- saveTokens(tokenPair: TokenPair): void
- getAccessToken(): string | null
- getRefreshToken(): string | null
- clearTokens(): void
- isAuthenticated(): boolean
- saveUserRole(role: UserRole): void
- getUserRole(): UserRole | null

### Fichier : lib/auth/AuthContext.tsx — 'use client'

Context React complet :
```typescript
interface AuthContextValue {
  user: UserRead | null
  isLoading: boolean
  isAuthenticated: boolean
  role: UserRole | null
  isAdmin: boolean
  isCreator: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}
```

Logique :
- Au mount : si token présent → appel GET /api/v1/users/me → hydrate user
- login() : appel authApi.login() → saveTokens() → saveUserRole() → refreshUser()
  → redirect selon rôle : admin → /admin/dashboard, creator → /creator/dashboard
- logout() : appel authApi.logout() → clearTokens() → redirect /login
- Auto-refresh : si 401 reçu → tente refreshToken() → si échec → logout()

### Fichier : middleware.ts (racine du projet)

```typescript
// Protection des routes selon le rôle
// /login et / → si auth → redirect vers dashboard du rôle
// /admin/* → requiert role admin ou super_admin → sinon 403
// /creator/* → requiert role creator ou admin → sinon 403
// /dashboard/* → requiert isAuthenticated → sinon /login
// Lecture du token depuis cookie karia_access_token
// Décodage JWT côté middleware pour vérifier le rôle sans appel API
```

---

## 🏗️ ÉTAPE 4 — GESTION DES ERREURS GLOBALE (DESIGN KARIA)

### Fichier : app/not-found.tsx

Page 404 complète design Karia :
- Fond bg-background pleine page
- Contenu centré verticalement et horizontalement
- KariaIcon avec animation CSS pulse subtile (keyframes opacity 1→0.6→1)
- Texte "404" en text-8xl font-bold text-primary avec glow subtle en dark mode
- Titre h1 : "Page introuvable"
- Description : "Cette page n'existe pas ou a été déplacée."
- Bouton primaire Karia : "Retour au dashboard" → /dashboard
- Bouton outline : "Page précédente" → router.back()
- Switcher dark/light en haut à droite
- Responsive mobile

### Fichier : app/error.tsx — 'use client'

Page erreur Next.js (erreurs runtime, erreurs 500) :
- Props : { error: Error & { digest?: string }, reset: () => void }
- useEffect(() => console.error(error), [error])
- Même structure que 404 mais "500"
- Description : "Une erreur inattendue est survenue."
- Bouton primaire : "Réessayer" → appelle reset()
- Bouton outline : "Retour à l'accueil" → /

### Fichier : app/unauthorized/page.tsx

Page 403 :
- Icône ShieldX (lucide-react) en rouge à la place du "403"
- Titre : "Accès refusé"
- Description : "Vous n'êtes pas autorisé à accéder à cette page."
- Bouton : "Retour à mon espace" → redirect selon rôle

### Fichier : components/ui/ErrorToast.tsx

Composant toast d'erreur API :
- Utilise shadcn Sonner ou Toast
- Variantes : success (vert), error (rouge), warning (jaune), info (cyan Karia)
- Fonction utilitaire : showApiError(error: ApiError) → affiche le bon toast
- Messages mappés :
  → NOT_FOUND : "Ressource introuvable"
  → SERVER_ERROR : "Erreur serveur. Réessayez dans quelques instants."
  → NETWORK_ERROR : "Connexion impossible. Vérifiez votre réseau."
  → CONFLICT : "Cette ressource existe déjà."
  → DEFAULT : error.message

---

## 🏗️ ÉTAPE 5 — HOOKS REACT QUERY

### Fichier : hooks/api/useSocialAccounts.ts

```typescript
// Tous les hooks pour social_accounts

export function useSocialAccounts(
  filters: SocialAccountFilterParams,
  page: number = 1,
  perPage: number = 20
): UseQueryResult<SocialAccountListResponse>

export function useSocialAccount(id: number): UseQueryResult<SocialAccount>

export function useSocialAccountsStats(): UseQueryResult<SocialAccountStats>
  // staleTime: 2 minutes, refetchInterval: 5 minutes

export function useContactAttempts(id: number): UseQueryResult<ContactAttempt[]>

export function useCreateSocialAccount(): UseMutationResult
  // onSuccess: invalidate ["social-accounts"]

export function useUpdateSocialAccount(): UseMutationResult
  // onSuccess: invalidate ["social-accounts", id]

export function useArchiveSocialAccount(): UseMutationResult
  // onSuccess: invalidate ["social-accounts"]

export function useUpdateContactStatus(): UseMutationResult
  // onSuccess: invalidate ["social-accounts", id] + toast success

export function useAddContactAttempt(): UseMutationResult
  // onSuccess: invalidate ["social-accounts", id, "contact-attempts"]
  //           + invalidate ["social-accounts", id]

export function useUpdateContentQuality(): UseMutationResult

export function useConvertToCreator(): UseMutationResult
  // onSuccess: toast "Créateur créé avec succès !" + router.push vers /admin/creators/[id]
  //           + invalidate ["social-accounts"] + invalidate ["creator-affiliates"]
```

### Fichier : hooks/api/useCreatorAffiliates.ts

```typescript
export function useCreatorAffiliates(): UseQueryResult<CreatorAffiliateListResponse>

export function useCreatorAffiliate(id: number): UseQueryResult<CreatorAffiliate>

export function useCreatorCommissions(
  id: number,
  filters?: CommissionFilterParams
): UseQueryResult<AffiliateCommissionListResponse>

export function usePaymentSummary(id: number): UseQueryResult<PaymentSummaryResponse>

export function useAdminPaymentClaims(): UseQueryResult<PaymentClaimListResponse>

export function useCreateCreatorAffiliate(): UseMutationResult
export function useUpdateCreatorAffiliate(): UseMutationResult
export function useApproveCommission(): UseMutationResult
export function useMarkCommissionPaid(): UseMutationResult
export function useCancelCommission(): UseMutationResult
export function useUpdatePaymentClaim(): UseMutationResult
  // onSuccess: toast selon statut + invalidate
```

### Fichier : hooks/api/useCreatorMe.ts

```typescript
export function useMyStats(): UseQueryResult<AffiliateStatsResponse>
  // staleTime: 5 minutes

export function useMyCommissions(
  filters?: CommissionFilterParams
): UseQueryResult<AffiliateCommissionListResponse>

export function useMyPerformance(
  params?: PerformanceFilterParams
): UseQueryResult<PerformanceResponse>

export function useMyPaymentClaims(): UseQueryResult<PaymentClaimListResponse>

export function useMyReferralStatus(): UseQueryResult<CreatorReferralStatusResponse>

export function useSubmitPaymentClaim(): UseMutationResult
  // onSuccess: toast "Réclamation soumise" + invalidate ["my-payment-claims"]
  //           + invalidate ["my-stats"]
```

---

## 🏗️ ÉTAPE 6 — COMPOSANTS RÉUTILISABLES

### components/social-accounts/PlatformBadge.tsx

Badge coloré par plateforme avec icône :
```typescript
type Props = { platform: SocialPlatform; size?: "xs" | "sm" | "md" }
```
Couleurs et icônes exactes :
- tiktok    → bg-black text-white, icône Music2
- instagram → bg-gradient-to-r from-pink-500 to-orange-400 text-white, icône Instagram
- facebook  → bg-blue-600 text-white, icône Facebook
- youtube   → bg-red-600 text-white, icône Youtube
- twitter   → bg-sky-500 text-white, icône Twitter
- linkedin  → bg-blue-700 text-white, icône Linkedin
- other     → bg-gray-500 text-white, icône Globe

### components/social-accounts/ContactStatusBadge.tsx

Couleurs et icônes :
- pending     → bg-gray-100 text-gray-600 dark:bg-gray-800, icône Clock
- contacted   → bg-blue-100 text-blue-700, icône Send
- no_response → bg-yellow-100 text-yellow-700, icône AlertCircle
- responded   → bg-cyan-100 text-cyan-700, icône MessageCircle
- agreed      → bg-green-100 text-green-700, icône CheckCircle
- refused     → bg-red-100 text-red-700, icône XCircle
- converted   → bg-purple-100 text-purple-700, icône Star

### components/social-accounts/ContentQualityBadge.tsx

- unreviewed → bg-gray-100 text-gray-500, icône Eye
- approved   → bg-green-100 text-green-700, icône BadgeCheck
- rejected   → bg-red-100 text-red-700, icône Ban

### components/social-accounts/FollowersCount.tsx

```typescript
// 1234 → "1.2K" | 1234567 → "1.2M" | 1000000000 → "1B"
// Affiche avec tooltip du nombre exact
```

### components/social-accounts/EngagementRateBadge.tsx

```typescript
// rate: number (en %)
// > 5%  → text-green-600 bg-green-50  "Excellent"
// 3-5%  → text-green-500 bg-green-50  "Bon"
// 1-3%  → text-yellow-600 bg-yellow-50 "Moyen"
// < 1%  → text-red-500 bg-red-50     "Faible"
```

### components/creator/PromoCodeDisplay.tsx

```typescript
// Affiche le code promo en font-mono prominent
// Bouton copier avec feedback (icône CheckCheck après copie)
// Badge statut : Actif (vert) / Inactif (rouge) / Expiré (gris)
// Si ends_at : affiche "Expire le [date]"
// Si max_redemptions : barre de progression total_signups/max_redemptions
```

### components/creator/CommissionStatusBadge.tsx

Badges pour statuts de commission :
- pending   → bg-yellow-100 text-yellow-700, icône Clock
- approved  → bg-blue-100 text-blue-700, icône ThumbsUp
- paid      → bg-green-100 text-green-700, icône BadgeDollarSign
- cancelled → bg-gray-100 text-gray-500, icône X
- refunded  → bg-orange-100 text-orange-600, icône RotateCcw

### components/creator/PaymentClaimStatusBadge.tsx

- pending  → jaune
- approved → bleu
- paid     → vert
- rejected → rouge

### components/charts/PerformanceLineChart.tsx

```typescript
// Recharts LineChart réutilisable
// Props :
//   data: PerformanceMonthData[]
//   lines: Array<{ key: string; label: string; color?: string }>
//   height?: number (default 300)
// Couleurs par défaut : primaire Karia pour la première courbe
// Tooltip custom stylisé shadcn card
// Axes formatés (mois en français abrégé, nombres formatés K/M)
// ResponsiveContainer
// Animation d'apparition au mount
```

### components/charts/FunnelChart.tsx

```typescript
// Funnel horizontal de conversion
// Props : stages: Array<{ label: string; value: number; color?: string }>
// Affiche chaque étape avec barre proportionnelle + % de conversion entre étapes
// Couleur primaire Karia pour les barres
```

### components/ui/StatCard.tsx

```typescript
// KPI Card réutilisable
// Props :
//   title: string
//   value: string | number
//   subtitle?: string
//   icon: LucideIcon
//   trend?: { value: number; label: string }  // positif = vert, négatif = rouge
//   variant?: "default" | "success" | "warning" | "danger"
//   isLoading?: boolean  // affiche Skeleton si true
// Variants :
//   default → icône dans bg-primary/10 text-primary
//   success → bg-green-50 text-green-600
//   warning → bg-yellow-50 text-yellow-600
//   danger  → bg-red-50 text-red-600
// Hover : shadow-md -translate-y-0.5 transition-all duration-200
// Glow dark mode sur l'icône : box-shadow primary à 15% opacité
```

### components/ui/DataTable.tsx

Table générique réutilisable :
```typescript
// Props :
//   columns: ColumnDef<T>[]
//   data: T[]
//   isLoading?: boolean  → affiche Skeleton rows
//   emptyMessage?: string
//   pagination?: { page, perPage, total, onPageChange }
// Utilise shadcn Table
// Hover sur les lignes
// Tri sur les colonnes configurées
```

### components/ui/FilterBar.tsx

```typescript
// Barre de filtres réutilisable
// Props : filters: FilterConfig[] | onChange: (values) => void
// FilterConfig : { key, label, type: "select" | "multiselect" | "search" | "daterange" }
// Bouton "Réinitialiser les filtres" si filtres actifs
```

---

## 🏗️ ÉTAPE 7 — LAYOUT PRINCIPAL (DASHBOARD + ADMIN)

### Fichier : app/(dashboard)/layout.tsx

Layout racine pour toutes les pages authentifiées (admin + dashboard commun) :
- Vérifie isAuthenticated → sinon redirect /login via AuthContext
- Affiche Sidebar + main content
- Fournit QueryClientProvider si pas déjà au niveau racine

### Fichier : components/layout/Sidebar.tsx

Sidebar complète avec DEUX niveaux de navigation selon le rôle :

Navigation ADMIN (role admin / super_admin) :
Dashboard          → /admin/dashboard        icône LayoutDashboard
Comptes Réseaux   → /admin/social-accounts   icône Users
Créateurs          → /admin/creators          icône Star
Commissions        → /admin/commissions       icône BadgeDollarSign
Réclamations       → /admin/payment-claims    icône Wallet
Paramètres         → /admin/settings          icône Settings

Navigation CREATOR (role creator) :
Mon Dashboard     → /creator/dashboard       icône LayoutDashboard
Mes Performances  → /creator/performance     icône TrendingUp
Mes Commissions   → /creator/commissions     icône BadgeDollarSign
Paiements         → /creator/payments        icône Wallet
Mon Profil        → /creator/profile         icône User

Comportement sidebar :
- Desktop : fixe à gauche, 240px ouvert / 64px collapsed
- Mobile : Sheet drawer (shadcn) déclenché par bouton hamburger
- Toggle collapse : bouton ChevronLeft/ChevronRight en bas
- Logo : KariaFullLogo si ouvert, KariaIcon si collapsed
  → text-gray-950 dark:text-white transition-colors duration-200
- Item actif : bg-primary/10 text-primary border-l-2 border-primary
- Item hover : bg-accent transition-colors duration-150
- Items collapsed : Tooltip avec label au hover
- En bas : avatar + nom + rôle badge + bouton logout (icône LogOut)

### Fichier : components/layout/TopBar.tsx

Header fixe en haut :
- Gauche : titre de la page courante (depuis usePathname)
- Centre : Input recherche globale avec icône Search (placeholder "Rechercher...")
- Droite :
  → Bouton Bell avec Badge rouge (count notifications si > 0)
  → Toggle dark/light (icône Sun/Moon)
  → Avatar dropdown : photo/initiales, email, rôle, lien "Mon profil", "Déconnexion"

---

## 🏗️ ÉTAPE 8 — PAGES ADMIN

### Page : app/(dashboard)/admin/dashboard/page.tsx

Dashboard admin principal.
SECTION 1 — KPI CARDS (4 colonnes desktop, 2 tablette, 1 mobile)
StatCard : Comptes prospects   | valeur total | icône Database      | trend ce mois
StatCard : Contactés ce mois   | valeur       | icône Send          | trend %
StatCard : Créateurs actifs    | valeur       | icône Star          | trend
StatCard : Commissions ce mois | valeur €     | icône DollarSign    | trend %
SECTION 2 — FUNNEL CONVERSION (pleine largeur)
FunnelChart avec étapes :
"Prospects" → "Contactés" → "Répondus" → "Accord" → "Convertis en créateurs"
Données depuis socialAccountsApi.getStats()
SECTION 3 — DEUX COLONNES
Colonne gauche (60%) : Activité récente
→ Liste des 10 derniers comptes ajoutés/contactés
→ Format : [avatar plateforme] [handle] [statut badge] [date relative]
→ Lien "Voir tous les comptes →"
Colonne droite (40%) : Créateurs top performers
→ Top 5 créateurs par total_commission_earned
→ Format : [rang] [nom] [code promo] [signups] [€ earned]
→ Lien "Voir tous les créateurs →"
SECTION 4 — GRAPHIQUE ÉVOLUTION (pleine largeur)
PerformanceLineChart : évolution des contacts/conversions sur 30 jours
Données mises à jour toutes les 5 minutes (staleTime + refetchInterval)

### Page : app/(dashboard)/admin/social-accounts/page.tsx

Page principale de gestion des comptes prospects.
HEADER
Titre "Comptes Réseaux Sociaux" + compteur "(X comptes)"
Bouton "Ajouter un compte" → ouvre CreateSocialAccountDialog
Bouton "Importer CSV" → ouvre ImportCsvDialog
KPI CARDS (4)
StatCard: Total comptes      | total | icône Database    | isLoading={isLoadingStats}
StatCard: Contactés ce mois  | count | icône Send
StatCard: Taux de réponse    | %     | icône TrendingUp
StatCard: Prêts à convertir  | count | icône UserCheck   | variant="success"
BARRE D'OUTILS
SearchInput (handle / display_name)
Select plateforme (Tous + options SocialPlatform)
Select statut (Tous + options ContactStatus)
Select qualité (Tous + options ContentQuality)
Select audience (Tous / Nano <10k / Micro 10-100k / Macro 100k-1M / Mega >1M)
Toggle vue Table/Grid (icônes List/LayoutGrid)
Bouton "Réinitialiser filtres" si filtres actifs (badge count)
VUE TABLE
Colonnes :
□ Checkbox (sélection multiple)
Avatar → profile_picture_url ou cercle coloré par plateforme avec initiales
Compte → handle (font-medium) + display_name (text-sm muted) + PlatformBadge
Abonnés → FollowersCount
Engagement → EngagementRateBadge
Statut → ContactStatusBadge
Qualité → ContentQualityBadge
Contacté → date relative last_contacted_at (ou "Jamais")
Actions → DropdownMenu :
"Voir le détail"       → router.push /admin/social-accounts/[id]
"Changer le statut"    → ouvre ChangeStatusDialog
"Valider le contenu"   → ouvre ContentQualityDialog
"Ajouter un contact"   → ouvre AddContactAttemptDialog
separator
"Convertir en créateur" → ouvre ConvertToCreatorDialog (disabled si statut ≠ agreed)
separator
"Archiver"             → AlertDialog confirmation → useArchiveSocialAccount()
VUE GRID (4 colonnes desktop, 2 tablette, 1 mobile)
Card par compte :
Avatar large (64px) centré
PlatformBadge en haut à droite (absolute)
handle + display_name
FollowersCount + EngagementRateBadge
ContactStatusBadge + ContentQualityBadge
Bouton "Contacter" (outline) + Bouton "Voir" (ghost)
Hover : shadow-md -translate-y-0.5
SKELETON LOADER : affiche 8 rows skeleton pendant isLoading
PAGINATION
"Afficher X sur Y résultats"
Boutons Previous / Next
Select "Résultats par page" : 10, 20, 50

### Dialogs pour social-accounts (tous dans components/social-accounts/dialogs/) :

**CreateSocialAccountDialog.tsx**
Form shadcn avec champs :
Plateforme* (Select)
Handle* (Input "@username")
Nom affiché (Input)
URL du profil (Input)
URL photo de profil (Input)
Bio (Textarea)
Niche (Input avec suggestions : fitness, tech, lifestyle, food, travel, beauty, gaming)
Pays (Select avec drapeaux)
Langue (Select)
Abonnés* (Input number)
Taux d'engagement (Input number %)
Tags (Input multi-tag)
Notes internes (Textarea)
Validation Zod
onSubmit : useCreateSocialAccount()
Toast succès/erreur

**ChangeStatusDialog.tsx**
Select ContactStatus avec descriptions de chaque statut
Textarea "Notes sur ce changement" (obligatoire si statut = refused/no_response)
onSubmit : useUpdateContactStatus()

**AddContactAttemptDialog.tsx**
Select "Canal de contact" : DM Instagram, DM TikTok, Email, DM Facebook, Autre
Textarea "Aperçu du message envoyé"
Switch "Réponse reçue"
Si réponse reçue → Textarea "Notes sur la réponse" + DatePicker "Date de réponse"
onSubmit : useAddContactAttempt()
Met automatiquement le statut à "contacted" si était "pending"

**ContentQualityDialog.tsx**
Trois boutons radio card :
Non évalué | Approuvé (vert) | Rejeté (rouge)
Textarea "Raison" (optionnel)
onSubmit : useUpdateContentQuality()

**ConvertToCreatorDialog.tsx**
Étape 1 — Configuration du créateur :
Code promo* (Input, généré auto format "NOM2024" + bouton Régénérer)
Nom d'affichage* (prérempli depuis display_name)
Email (prérempli depuis données du compte)
Commission % (Input number, default 20)
Récompense (Select : boost_trial, extra_quota, none)
Nombre de jours récompense (Input number, default 7)
Étape 2 — Lier à un compte utilisateur (optionnel) :
Input recherche email utilisateur
Si trouvé : affiche carte utilisateur + case à cocher "Lier ce compte"
Note : "Sans compte lié, le créateur pourra se connecter plus tard"
Étape 3 — Récapitulatif :
Affiche toutes les infos configurées
Bouton "Confirmer et créer le créateur"
onSubmit : useConvertToCreator()
onSuccess : toast succès + redirect /admin/creators/[newId]

**ImportCsvDialog.tsx**
Zone drag & drop (shadcn)
Format attendu : platform,handle,display_name,followers_count,engagement_rate
Télécharger template CSV
Preview des X premières lignes avant import
onSubmit : appel API bulk create
Rapport : X créés, X erreurs (avec détails)

### Page : app/(dashboard)/admin/social-accounts/[id]/page.tsx

Détail complet d'un compte prospect.
HEADER
Bouton ← Retour (router.back())
Avatar large (80px) + PlatformBadge en overlay
handle en text-2xl font-bold
display_name en muted
ContactStatusBadge + ContentQualityBadge
Bouton "Modifier" → ouvre EditDialog
Bouton "..." → DropdownMenu actions
TABS (shadcn Tabs)
Tab 1 : "Informations"
Grid 2 colonnes :
Col gauche : Stats
FollowersCount avec icône Users
Engagement avec EngagementRateBadge
Posts count
Vues moyennes
Likes moyens
Commentaires moyens
Col droite : Infos
Niche (badge)
Pays + Langue
URL profil (lien externe)
Tags (badges)
Date d'ajout
Ajouté par (admin id)
Section "Bio"
Texte bio dans une card
Tab 2 : "Historique contacts"
Timeline verticale des ContactAttempts :
Chaque entrée :
Date + heure
Canal de contact (badge)
Message preview (texte tronqué + expand)
Réponse reçue : badge Oui (vert) / Non (rouge)
Si réponse : date réponse + notes
Bouton flottant "Ajouter une tentative" → AddContactAttemptDialog
Empty state si aucun contact : "Aucun contact enregistré"
Tab 3 : "Notes internes"
Textarea auto-expandable
Auto-save avec debounce 1000ms → PATCH /api/v1/social-accounts/[id]
Indicateur "Sauvegardé" / "Sauvegarde..."
Historique basique (dernier saved_at)
BARRE D'ACTIONS FLOTTANTE (sticky top-4 dans un aside)
Bouton primaire : "Changer le statut" → ChangeStatusDialog
Bouton outline : "Valider le contenu" → ContentQualityDialog
Bouton outline : "Ajouter un contact" → AddContactAttemptDialog
Bouton vert : "Convertir en créateur" → ConvertToCreatorDialog
(visible uniquement si contact_status === "agreed")
(disabled avec tooltip si contact_status !== "agreed")
Séparateur
Bouton destructive outline : "Archiver" → AlertDialog

### Page : app/(dashboard)/admin/creators/page.tsx

Liste des créateurs du programme Karia.
HEADER
Titre "Créateurs Karia" + compteur
Bouton "Créer un créateur" → CreateCreatorDialog
KPI CARDS (4)
StatCard: Créateurs actifs    | count
StatCard: Commission gagnée   | total_commission_earned €
StatCard: Commission payée    | total_commission_paid €
StatCard: En attente paiement | commission_pending €
TABLE
Colonnes :
Avatar + Nom (display_name) + email
Code promo → PromoCodeDisplay compact (avec bouton copier)
Plateformes → badges PlatformBadge pour chaque handle non-null
Signups / Conversions → "X / Y"
Commission → "X€ gagnés / Y€ payés"
Statut → Badge Actif/Inactif
Vérifié → Badge CheckCircle vert / Circle gris
Actions → DropdownMenu :
"Voir le détail"
"Modifier"
"Gérer les commissions"
separator
"Activer" / "Désactiver" (toggle is_active)
Pagination + SearchInput + Filtres (actif/inactif, vérifié/non)

### Page : app/(dashboard)/admin/creators/[id]/page.tsx

Détail créateur avec Tabs.
HEADER
Avatar + display_name + email
PromoCodeDisplay (taille medium)
Badge Actif/Inactif + Badge Vérifié
Boutons : "Modifier" | "..." (Activer/Désactiver, Supprimer)
TABS
Tab 1 : "Vue générale"
KPI Grid (3 cols) :
StatCard: Total signups
StatCard: Total conversions
StatCard: Taux conversion (conversions/signups %)
StatCard: Revenus générés (total_gross_revenue €)
StatCard: Commissions gagnées (total_commission_earned €)
StatCard: Commissions payées (total_commission_paid €)
PaymentSummary section :
Solde disponible (total_to_claim)
En attente | Approuvé | Payé
Bouton "Approuver les commissions disponibles"
Tab 2 : "Performance"
FilterBar : période (1 mois, 3 mois, 6 mois, 1 an)
PerformanceLineChart multi-courbes :
Courbe 1 : signups (couleur primary Karia)
Courbe 2 : conversions (couleur secondary)
Courbe 3 : commission_earned (couleur accent)
Tableau récap mensuel :
Mois | Signups | Conversions | Revenus bruts | Commission
Tab 3 : "Commissions"
FilterBar : statut (pending/approved/paid/cancelled)
DataTable commissions :
Date | Transaction | Plan | Montant brut | % | Commission | Statut | Disponible le | Actions
Actions par ligne :
Approuver (si pending)
Marquer payé (si approved + available_at dépassé)
Annuler (si pending ou approved)
Total de la sélection filtrée
Tab 4 : "Réclamations paiement"
DataTable PaymentClaim :
Date | Montant | Méthode | Statut | Date traitement | Notes admin | Actions
Actions :
Approuver → Dialog confirmation
Marquer payé → Dialog confirmation
Rejeter → Dialog avec textarea notes obligatoires
Tab 5 : "Informations"
Form éditable (tous les champs CreatorAffiliate) :
display_name, legal_name, email, phone
instagram_handle, tiktok_handle, youtube_handle, website_url
referral_code (readonly avec bouton régénérer)
default_commission_percent
default_reward_type, default_reward_days
starts_at, ends_at (DatePicker)
max_redemptions
notes (Textarea)
Bouton "Sauvegarder les modifications"
onSubmit : useUpdateCreatorAffiliate()

### Page : app/(dashboard)/admin/commissions/page.tsx

Vue globale de toutes les commissions (tous les créateurs).
KPI CARDS
Total commissions pending : X€
Total commissions approved : X€
Total commissions paid (ce mois) : X€
Commissions annulées : X€
TABLE TOUTES COMMISSIONS
Créateur | Utilisateur affilié | Date | Montant brut | Commission | Statut | Actions
Filtres : statut, créateur (Select), période (DateRange)
Actions bulk : "Approuver la sélection"

### Page : app/(dashboard)/admin/payment-claims/page.tsx

Gestion des réclamations de paiement.
KPI CARDS
Réclamations en attente | count
Montant total réclamé   | X€
Réclamations approuvées | count
Traitées ce mois        | count
TABLE
Créateur | Date demande | Montant | Méthode | Statut | Date traitement | Notes | Actions
Actions :
Approuver → Badge change + processed_at
Marquer payé → confirmation
Rejeter → Dialog avec notes obligatoires

---

## 🏗️ ÉTAPE 9 — LAYOUT ESPACE CRÉATEUR

### Fichier : app/(creator)/layout.tsx

Layout dédié à l'espace créateur :
- Vérifie role === "creator" ou "admin" → sinon redirect /unauthorized
- Sidebar adaptée navigation créateur uniquement
- Bannière de bienvenue au premier accès (localStorage karia_creator_welcomed)

### Fichier : app/(creator)/creator/dashboard/page.tsx

Dashboard personnel du créateur.
HEADER
"Bonjour, [display_name] 👋"
sous-titre "Voici vos performances du programme Creator Karia"
SECTION 1 — MON CODE PROMO (card prominente)
PromoCodeDisplay taille large centré
Statut du code (Actif/Inactif/Expiré)
Si ends_at : compte à rebours "Expire dans X jours"
Si max_redemptions : "X / Y utilisations"
Bouton "Partager mon code" → Sheet avec liens partage (copier, WhatsApp, etc.)
SECTION 2 — KPI CARDS (4)
StatCard: Personnes inscrites    | total_signups   | icône Users
StatCard: Conversions en payants | total_conversions | icône TrendingUp
StatCard: Mes gains totaux       | commission_earned | icône DollarSign
StatCard: Mon solde disponible   | total_to_claim  | icône Wallet | variant="success"
SECTION 3 — DEUX COLONNES
Colonne gauche : Mini graphique 30 jours
PerformanceLineChart compact (height=200)
Lien "Voir mes performances →"
Colonne droite : Mes dernières commissions
Liste 5 dernières commissions
Format : [date] [statut badge] [montant]
Lien "Voir toutes mes commissions →"
SECTION 4 — CTA PAIEMENT (si total_to_claim > 0)
Card accent avec bordure primary
"Vous avez X€ disponibles à réclamer"
Bouton "Demander mon paiement" → redirect /creator/payments

### Page : app/(creator)/creator/performance/page.tsx
HEADER
Titre "Mes Performances"
Sous-titre avec période sélectionnée
FILTRES
Select période :
"Ce mois"
"3 derniers mois"
"6 derniers mois"
"Cette année"
"Personnalisé" → DatePicker from/to (shadcn DateRangePicker)
Bouton "Appliquer"
KPI PÉRIODE (4 cards)
Signups dans la période
Conversions dans la période
Revenus générés dans la période
Commission gagnée dans la période
GRAPHIQUE PRINCIPAL
PerformanceLineChart multi-courbes (height=350)
Courbe 1 : Signups (primary)
Courbe 2 : Conversions (secondary)
Courbe 3 : Commission (accent)
Légende interactive (click pour masquer/afficher courbe)
TABLEAU MENSUEL
DataTable :
Mois | Signups | Conversions | Taux conv. | Revenus bruts | Ma commission
Tri par mois décroissant
Total ligne en bas
SECTION REWARD ANALYTICS
Card : "Utilisateurs avec reward actif via mon code"
Card : "Taux conversion reward → abonnement payant"

### Page : app/(creator)/creator/commissions/page.tsx
HEADER
Titre "Mes Commissions"
FILTRES
Select statut : Tous / En attente / Approuvées / Payées / Annulées
DateRangePicker période
Bouton réinitialiser
TOTAL FILTRÉ
"X commissions pour un total de Y€ dans cette période"
TABLE
Date | Utilisateur | Plan souscrit | Montant brut | % | Ma commission | Statut badge | Disponible le
Note sur l'utilisateur : anonymisé "Client #XXX" (RGPD)
Si available_at > today → affiche date en orange "Disponible le JJ/MM"
Si available_at <= today et approved → affiche "Disponible" en vert
PAGINATION
Résultats par page : 10 / 25 / 50

### Page : app/(creator)/creator/payments/page.tsx
SECTION SOLDE (card prominente, bg-card border-2 border-primary/20)
Titre "Mon solde disponible"
Montant total_to_claim en text-4xl font-bold text-primary
Détails en dessous :
Commission en attente (pending) : X€
Commission approuvée disponible : X€
Déjà payé (total) : X€
Bouton "Demander mon paiement" →
Visible si total_to_claim > 0
Si = 0 : button disabled + tooltip "Aucun solde disponible"
DIALOG "DEMANDER UN PAIEMENT"
Étape 1 — Montant :
Input "Montant à réclamer" (max = total_to_claim)
Info : "Montant disponible : X€"
Validation : 0 < montant <= total_to_claim
Étape 2 — Méthode de paiement :
Select méthode :
"Virement bancaire" → champs : IBAN, BIC, Titulaire du compte
"PayPal"           → champ : Adresse email PayPal
"Autre"            → champ texte libre
Switch "Sauvegarder pour la prochaine fois"
Étape 3 — Confirmation :
Récapitulatif :
Montant demandé : X€
Méthode : ...
Délai de traitement : 5-7 jours ouvrés
Bouton "Confirmer ma demande"
onSubmit : useSubmitPaymentClaim()
onSuccess : toast "Demande envoyée ! L'équipe Karia va traiter votre demande."
+ invalidate stats
  TABLEAU "HISTORIQUE DES RÉCLAMATIONS"
  Titre "Mes demandes de paiement"
  DataTable :
  Date demande | Montant | Méthode | Statut badge | Date traitement | Notes équipe Karia
  Empty state : "Vous n'avez pas encore soumis de demande de paiement"
  SECTION INFO
  Card info :
  "Comment fonctionnent les paiements ?"
  Accordion :
  Quand mes commissions deviennent-elles disponibles ? → Après 14 jours de rétention
  Quels sont les délais de paiement ? → 5-7 jours ouvrés après approbation
  Quel montant minimum puis-je réclamer ? → 10€

### Page : app/(creator)/creator/profile/page.tsx
HEADER
Titre "Mon profil créateur"
CARD INFOS PRINCIPALES
Avatar (initiales dans cercle primary) + display_name + email
Badge rôle "Creator"
Code promo : PromoCodeDisplay
FORM (éditable)
display_name*
email (readonly, contact admin pour modifier)
phone
instagram_handle
tiktok_handle
youtube_handle
website_url
Bouton "Sauvegarder"
onSubmit : PATCH /api/v1/creator-affiliates/{id}
SECTION "Mon code promo"
PromoCodeDisplay grande taille
Statut + expiration + max redemptions
Info : "Pour modifier votre code promo, contactez l'équipe Karia"
SECTION "Mon compte Karia"
Email : ... (readonly)
Mot de passe : "••••••••" + Bouton "Changer mon mot de passe"
Lien "Supprimer mon compte"

---

## 🏗️ ÉTAPE 10 — PAGES AUTH

Améliore les pages d'auth existantes (créées lors de la refonte design)
pour les connecter au vrai backend.

### Page : app/(auth)/login/page.tsx
Connecte le formulaire existant à authApi.login() :

onSubmit : appel authApi.login(email, password)
Loading state sur le bouton pendant l'appel
Gestion erreurs :
→ 401 : "Email ou mot de passe incorrect"
→ 403 : "Votre compte est désactivé, contactez l'équipe Karia"
→ network : "Connexion impossible"
onSuccess : redirect selon role
admin/super_admin → /admin/dashboard
creator → /creator/dashboard
user → /dashboard
Mémoriser l'email (localStorage karia_last_email)


### Page : app/(auth)/forgot-password/page.tsx
Étape 1 — Saisie email :
Input email + bouton "Envoyer le code"
onSubmit : authApi.sendResetPasswordCode(email)
Étape 2 — Saisie code :
6 inputs séparés pour le code OTP (style shadcn Input)
Auto-focus sur le suivant
Bouton "Renvoyer le code" (avec countdown 60s)
onSubmit : authApi.verifyResetPasswordCode(email, code)
Étape 3 — Nouveau mot de passe :
Input password + confirmation
Validation Zod (min 8 chars, 1 maj, 1 chiffre)
onSubmit : authApi.updatePassword(email, new_password)
onSuccess Étape 3 : toast + redirect /login

---

## 🏗️ ÉTAPE 11 — PROVIDERS ET CONFIGURATION

### Fichier : app/providers.tsx — 'use client'

```typescript
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Toaster position="top-right" richColors />
          {children}
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}
```

QueryClient config :
- defaultOptions.queries.retry : 1
- defaultOptions.queries.staleTime : 30 secondes
- defaultOptions.mutations.onError : showApiError()

### Fichier : app/layout.tsx

Ajoute Providers au layout racine si pas déjà fait.
Favicon : /public/karia-icon.svg
Font : Inter de next/font/google

---

## ✨ RÈGLES DESIGN KARIA (non négociables)

### Logos
KariaIcon et KariaFullLogo :
- fill="currentColor" sur tous les paths
- Light → text-gray-950 / Dark → text-white
- Transition : transition-colors duration-200
- JAMAIS de couleur hardcodée dans les SVGs

### Palette et thème
- Toujours bg-background, bg-card, text-foreground, text-muted-foreground
- Primaire Karia cyan/bleu via CSS vars déjà définis
- Dark mode glow : box-shadow 0 0 20px hsl(var(--primary) / 0.15) sur éléments primaires
- Toutes les pages supportent dark ET light

### Composants
- Base shadcn/ui exclusivement
- Hover : transition-all duration-200 partout
- Cards : hover:shadow-md hover:-translate-y-0.5 transition-all duration-200
- Bouton primaire : hover avec glow box-shadow primary/30

### Pages d'erreur
- 404, 500, 403 : KariaIcon animé + design épuré centré Karia
- Jamais de page blanche

### Loading states
- Skeleton shadcn sur toutes les listes et tables
- Jamais de spinner générique sans contexte Karia

### Toasts
- Succès : vert
- Erreur : rouge destructive
- Info : cyan Karia
- Position : top-right

### Responsive
- Mobile first
- Sidebar → Sheet drawer sur mobile
- Tables → scroll horizontal sur mobile + colonnes réduites
- Cards → 1 col mobile, 2 tablette, 4 desktop

---

## 🚀 ORDRE D'EXÉCUTION STRICT

ÉTAPE 0 : Exploration (OBLIGATOIRE, rien avant)
ÉTAPE 1 : Types TypeScript globaux (lib/types/api.ts)
ÉTAPE 2 : Client HTTP + API functions (lib/api/)
ÉTAPE 3 : Auth frontend (session, AuthContext, middleware)
ÉTAPE 4 : Providers + layout racine
ÉTAPE 5 : Gestion erreurs globale (404, 500, 403, ErrorToast)
ÉTAPE 6 : Hooks React Query (hooks/api/)
ÉTAPE 7 : Composants réutilisables (components/social-accounts/, components/creator/, components/charts/, components/ui/)
ÉTAPE 8 : Layout sidebar + topbar
ÉTAPE 9 : Pages auth (login, forgot-password)
ÉTAPE 10 : Pages admin (dashboard, social-accounts, creators, commissions, payment-claims)
ÉTAPE 11 : Espace créateur (dashboard, performance, commissions, payments, profile)

Pour chaque fichier :
- Réécrit COMPLÈTEMENT si existant
- Créé de zéro si absent
- TypeScript strict, zéro any implicite
- Imports depuis les chemins exacts identifiés lors de l'exploration

À la fin : liste COMPLÈTE de tous les fichiers créés/modifiés avec leur chemin exact.
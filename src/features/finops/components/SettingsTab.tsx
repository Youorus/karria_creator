"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Badge } from "@/shared/components/ui/badge";
import {
  Save,
  RotateCcw,
  Cpu,
  Server,
  Wallet,
  Database,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { InfoTooltip } from "./InfoTooltip";
import { useFinOpsSettings, useUpdateFinOpsSettings } from "../hooks/use-finops";
import type { FinOpsSettings } from "../types";

// ─── Defaults (mirrors backend defaults) ─────────────────────────────────────
const DEFAULTS: FinOpsSettings = {
  // IA
  gemini_price_per_1k_tokens:    0.000125,
  openai_price_per_1k_tokens:    0.002000,
  elevenlabs_price_per_char:     0.000030,
  openai_embedding_price_per_1k: 0.000100,
  openai_whisper_price_per_min:  0.006000,
  // Génération
  pdf_render_price_per_unit:     0.001000,
  // Infrastructure
  monthly_infra_cost_render:     100.00,
  monthly_infra_cost_qdrant:     50.00,
  monthly_infra_cost_redis:      30.00,
  storage_price_per_gb:          0.023,
  // Économie
  eur_usd_rate:                  0.92,
  free_tier_monthly_budget:      0.50,
  premium_tier_monthly_budget:   5.00,
};

type SettingsKey = keyof FinOpsSettings;

interface FieldConfig {
  key: SettingsKey;
  label: string;
  unit: string;
  step: string;
  tooltip: string;
}

interface GroupConfig {
  label: string;
  icon: React.ElementType;
  colorClass: string;
  fields: FieldConfig[];
}

const GROUPS = [
  {
    label: "Providers IA",
    icon: Cpu,
    colorClass: "text-primary",
    fields: [
      {
        key: "gemini_price_per_1k_tokens",
        label: "Gemini — Prix / 1k tokens",
        unit: "€ / 1k tokens",
        step: "0.000001",
        tooltip: "Coût d'entrée+sortie pour 1 000 tokens Gemini Pro. Trouvez la valeur exacte sur console.cloud.google.com > Gemini API > Pricing. Ex : Gemini 1.5 Flash = 0.000125€/1k.",
      },
      {
        key: "openai_price_per_1k_tokens",
        label: "OpenAI Chat — Prix / 1k tokens",
        unit: "€ / 1k tokens",
        step: "0.0001",
        tooltip: "Coût pour les appels GPT-4o / GPT-4 Turbo. Vérifiez sur platform.openai.com/pricing. Le taux EUR/USD ci-dessous est appliqué automatiquement lors du calcul.",
      },
      {
        key: "elevenlabs_price_per_char",
        label: "ElevenLabs — Prix / caractère",
        unit: "€ / char",
        step: "0.000001",
        tooltip: "ElevenLabs facture au caractère de texte synthétisé. Regardez votre plan sur elevenlabs.io > Billing. Plan Starter = ~0.00003€/char.",
      },
      {
        key: "openai_embedding_price_per_1k",
        label: "OpenAI Embeddings — Prix / 1k tokens",
        unit: "€ / 1k tokens",
        step: "0.000001",
        tooltip: "Coût des embeddings vectoriels (text-embedding-3-small ou ada-002), utilisés pour le Matching Score. Consulter platform.openai.com/pricing > Embeddings.",
      },
      {
        key: "openai_whisper_price_per_min",
        label: "Whisper — Prix / minute audio",
        unit: "€ / min",
        step: "0.001",
        tooltip: "Whisper de OpenAI est facturé par minute d'audio transcrit. Tarif public : $0.006/min. Utilisé par la feature Transcription Audio.",
      },
    ],
  },
  {
    label: "Génération de Documents",
    icon: Database,
    colorClass: "text-cyan-500",
    fields: [
      {
        key: "pdf_render_price_per_unit",
        label: "PDF Engine — Prix par rendu",
        unit: "€ / PDF",
        step: "0.0001",
        tooltip: "Coût unitaire pour générer un CV au format PDF via votre moteur de rendu (Puppeteer, WeasyPrint, etc.). Calculez-le selon votre coût serveur Render.com divisé par le nombre de PDFs générés/mois.",
      },
    ],
  },
  {
    label: "Infrastructure (Mensuel)",
    icon: Server,
    colorClass: "text-violet-500",
    fields: [
      {
        key: "monthly_infra_cost_render",
        label: "Render.com — Serveurs applicatifs",
        unit: "€ / mois",
        step: "5",
        tooltip: "Coût mensuel fixe de vos instances Render.com (API, workers, crons). Consultez votre dashboard Render > Billing. Ce montant est proratisé par jour dans le calcul d'overview.",
      },
      {
        key: "monthly_infra_cost_qdrant",
        label: "Qdrant — Base vectorielle",
        unit: "€ / mois",
        step: "5",
        tooltip: "Coût mensuel du cluster Qdrant hébergeant les embeddings pour le Matching. Consultez cloud.qdrant.io > Billing.",
      },
      {
        key: "monthly_infra_cost_redis",
        label: "Redis — Cache & Sessions",
        unit: "€ / mois",
        step: "5",
        tooltip: "Coût mensuel de votre instance Redis (Upstash, Redis Cloud, etc.) utilisée pour le cache et les sessions utilisateurs.",
      },
      {
        key: "storage_price_per_gb",
        label: "Stockage S3 — Prix / Go",
        unit: "€ / Go / mois",
        step: "0.001",
        tooltip: "Coût de stockage AWS S3 ou compatible par Go/mois. Tarif standard S3 = 0.023$/Go. Multiplié par le volume total stocké pour calculer le coût mensuel.",
      },
    ],
  },
  {
    label: "Paramètres Économiques",
    icon: Wallet,
    colorClass: "text-emerald-500",
    fields: [
      {
        key: "eur_usd_rate",
        label: "Taux EUR/USD",
        unit: "EUR pour 1 USD",
        step: "0.01",
        tooltip: "Taux de conversion USD → EUR appliqué à tous les coûts providers (facturés en USD). Mettez-le à jour mensuellement ou utilisez un taux moyen conservateur (0.92 = 1 USD = 0.92€).",
      },
      {
        key: "free_tier_monthly_budget",
        label: "Budget Free Tier / utilisateur",
        unit: "€ / user / mois",
        step: "0.05",
        tooltip: "Plafond de dépense IA par utilisateur gratuit. Une fois ce seuil dépassé, les features IA peuvent être limitées pour ce compte. Permet de contrôler les coûts des utilisateurs non-payants.",
      },
      {
        key: "premium_tier_monthly_budget",
        label: "Budget Premium / utilisateur",
        unit: "€ / user / mois",
        step: "0.5",
        tooltip: "Plafond de dépense IA par abonné Premium. Doit rester inférieur au prix d'abonnement mensuel pour assurer la rentabilité. Ex : abonnement à 29€/mois → budget IA max 5€ = 83% de marge brute sur les coûts variables.",
      },
    ],
  },
  {
    label: "Devise & Taux",
    icon: Globe,
    colorClass: "text-amber-500",
    fields: [],  // eur_usd_rate moved to Économie — kept for extensibility
  },
].filter((g) => g.fields.length > 0);

// ─── Component ────────────────────────────────────────────────────────────────
export function SettingsTab() {
  const { data: remoteSettings }              = useFinOpsSettings();
  const { mutate: saveSettings, isPending }   = useUpdateFinOpsSettings();

  const [values, setValues] = useState<FinOpsSettings>({ ...DEFAULTS });
  const [dirty,  setDirty]  = useState(false);

  useEffect(() => {
    if (remoteSettings) {
      setValues(remoteSettings);
      setDirty(false);
    }
  }, [remoteSettings]);

  const update = (key: SettingsKey, val: string) => {
    setValues((prev) => ({ ...prev, [key]: parseFloat(val) || 0 }));
    setDirty(true);
  };

  const reset = () => {
    setValues(remoteSettings ?? { ...DEFAULTS });
    setDirty(false);
  };

  const save = () => {
    saveSettings(values, { onSuccess: () => setDirty(false) });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Intro callout */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-700 dark:text-amber-400 flex gap-3">
        <InfoTooltip
          content="Ces paramètres définissent le modèle économique de Karria. Toute modification impacte immédiatement le calcul des KPIs dans l'onglet Analytics. Vérifiez les prix sur les dashboards de chaque provider avant de sauvegarder."
          side="right"
        />
        <p className="leading-relaxed">
          Ces valeurs définissent le modèle économique utilisé pour tous les calculs de l&apos;onglet Analytics.
          Mettez-les à jour dès que vous négociez de nouveaux tarifs avec un provider.
        </p>
      </div>

      {GROUPS.map((group) => {
        const Icon = group.icon;
        return (
          <Card key={group.label} className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle
                className={cn(
                  "flex items-center gap-2 text-xs font-bold uppercase tracking-widest",
                  group.colorClass
                )}
              >
                <Icon className="h-4 w-4" />
                {group.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {group.fields.map((field) => (
                <div
                  key={field.key}
                  className="flex flex-col sm:flex-row sm:items-center gap-2"
                >
                  {/* Label + tooltip */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Label className="text-sm font-medium">{field.label}</Label>
                      <InfoTooltip content={field.tooltip} side="right" />
                    </div>
                  </div>

                  {/* Input + unit */}
                  <div className="flex items-center gap-2 shrink-0">
                    <Input
                      type="number"
                      value={values[field.key as SettingsKey]}
                      onChange={(e) => update(field.key as SettingsKey, e.target.value)}
                      step={field.step}
                      min={0}
                      className="w-full sm:w-40 font-mono text-sm text-right"
                    />
                    <span className="text-[11px] text-muted-foreground sm:w-28 leading-tight shrink-0">
                      {field.unit}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        );
      })}

      {/* Save / reset */}
      <div className="flex items-center gap-3 pt-2 pb-8">
        <Button onClick={save} disabled={isPending || !dirty} className="glow-primary">
          <Save className="mr-2 h-4 w-4" />
          {isPending ? "Sauvegarde..." : "Sauvegarder"}
        </Button>
        <Button variant="outline" onClick={reset} disabled={!dirty}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Annuler les modifications
        </Button>
        {dirty && (
          <Badge variant="outline" className="text-amber-500 border-amber-500/30 bg-amber-500/5">
            Modifications non sauvegardées
          </Badge>
        )}
      </div>
    </div>
  );
}

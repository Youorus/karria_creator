"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Label } from "@/shared/components/ui/label";
import { Input } from "@/shared/components/ui/input";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Target, Users, DollarSign, Minus } from "lucide-react";
import { motion } from "framer-motion";
import { finopsService } from "../services/finops.service";
import { InfoTooltip } from "./InfoTooltip";

const SCENARIOS = [
  { label: "Actuel", users: 400 },
  { label: "10k", users: 10_000 },
  { label: "100k", users: 100_000 },
  { label: "1M", users: 1_000_000 },
];

function formatEur(n: number) {
  if (!isFinite(n)) return "∞";
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M€`;
  if (Math.abs(n) >= 1_000) return `${(n / 1_000).toFixed(1)}k€`;
  return `${n.toFixed(2)}€`;
}

function SimSlider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  display,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  display: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium text-foreground">{label}</Label>
        <span className="text-sm font-bold text-primary tabular-nums">{display}</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 appearance-none rounded-full cursor-pointer bg-muted
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:h-4
            [&::-webkit-slider-thumb]:w-4
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-primary
            [&::-webkit-slider-thumb]:shadow-md
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-white
            [&::-moz-range-thumb]:h-4
            [&::-moz-range-thumb]:w-4
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-primary
            [&::-moz-range-thumb]:border-none"
          style={{
            background: `linear-gradient(to right, hsl(var(--primary)) ${pct}%, hsl(var(--muted)) ${pct}%)`,
          }}
        />
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground">
        <span>{min.toLocaleString("fr-FR")}</span>
        <span>{max >= 1_000_000 ? "1M" : max >= 1_000 ? `${max / 1000}k` : max}</span>
      </div>
    </div>
  );
}

function ResultCard({
  label,
  value,
  colorClass,
  icon,
  negative,
}: {
  label: string;
  value: string;
  colorClass: string;
  icon?: React.ReactNode;
  negative?: boolean;
}) {
  return (
    <Card className="border-border bg-card/50">
      <CardContent className="pt-4 pb-4">
        <p className="text-xs text-muted-foreground mb-1.5">{label}</p>
        <div className="flex items-center gap-1">
          {negative && <Minus className="h-3.5 w-3.5 text-muted-foreground shrink-0" />}
          {icon && <span className={cn("shrink-0", colorClass)}>{icon}</span>}
          <p className={cn("text-xl font-bold tabular-nums", colorClass)}>{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function SimulatorTab() {
  const [totalUsers, setTotalUsers] = useState(400);
  const [premiumPct, setPremiumPct] = useState(10);
  const [price, setPrice] = useState(29);
  const [aiCost, setAiCost] = useState(0.87);
  const [infra, setInfra] = useState(150);

  const result = useMemo(
    () =>
      finopsService.simulate({
        total_users: totalUsers,
        premium_pct: premiumPct,
        price,
        ai_cost: aiCost,
        infra,
      }),
    [totalUsers, premiumPct, price, aiCost, infra]
  );

  const isProfit = result.profit > 0;
  const breakevenPct =
    isFinite(result.breakeven) && result.breakeven > 0
      ? Math.min((totalUsers / result.breakeven) * 100, 100)
      : isProfit
      ? 100
      : 0;

  return (
    <div className="space-y-6">
      {/* Scenario quick-pick — scroll on mobile */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-sm text-muted-foreground whitespace-nowrap shrink-0">Scénarios :</span>
        <InfoTooltip
          content="Chargez instantanément un volume d'utilisateurs prédéfini pour comparer la rentabilité à différentes échelles. Utilisez 'Actuel' pour les vraies données, les autres pour projeter."
          side="right"
        />
        {SCENARIOS.map((s) => (
          <Button
            key={s.label}
            variant={totalUsers === s.users ? "default" : "outline"}
            size="sm"
            onClick={() => setTotalUsers(s.users)}
            className={cn("transition-all whitespace-nowrap shrink-0", totalUsers === s.users && "glow-primary")}
          >
            {s.label}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        {/* Left — inputs */}
        <Card className="border-border bg-card">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="h-4 w-4 text-primary" />
                Paramètres du Modèle
              </CardTitle>
              <InfoTooltip
                content="Ces sliders définissent les hypothèses de votre modèle économique. Modifiez-les pour répondre à des questions comme : 'À quel prix d'abonnement atteignons-nous la rentabilité ?' ou 'Combien d'users faut-il pour couvrir l'infra ?'"
                side="right"
              />
            </div>
            <CardDescription>
              Ajustez les variables pour explorer différents scénarios.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-7">
            <SimSlider
              label="Utilisateurs Totaux"
              value={totalUsers}
              onChange={setTotalUsers}
              min={100}
              max={1_000_000}
              step={100}
              display={totalUsers >= 1_000_000 ? "1M" : totalUsers >= 1_000 ? `${(totalUsers / 1000).toFixed(0)}k` : totalUsers.toString()}
            />
            <SimSlider
              label="Taux de Conversion Premium"
              value={premiumPct}
              onChange={setPremiumPct}
              min={1}
              max={50}
              step={1}
              display={`${premiumPct}%`}
            />
            <SimSlider
              label="Prix Abonnement Premium"
              value={price}
              onChange={setPrice}
              min={5}
              max={200}
              step={1}
              display={`${price}€/mois`}
            />
            <SimSlider
              label="Coût IA par Utilisateur"
              value={aiCost}
              onChange={setAiCost}
              min={0.01}
              max={10}
              step={0.01}
              display={`${aiCost.toFixed(2)}€/user`}
            />
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Coût Infra Fixe Mensuel</Label>
                <span className="text-sm font-bold text-primary">{infra}€</span>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  value={infra}
                  onChange={(e) => setInfra(Number(e.target.value))}
                  className="w-32 font-mono text-sm"
                  min={0}
                />
                <span className="text-xs text-muted-foreground">€/mois</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right — live results */}
        <div className="space-y-4">
          {/* Profit hero card */}
          <motion.div
            key={Math.round(result.profit)}
            initial={{ scale: 0.98, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            <Card
              className={cn(
                "border-2 relative overflow-hidden",
                isProfit
                  ? "border-emerald-500/30 bg-emerald-500/5"
                  : "border-rose-500/30 bg-rose-500/5"
              )}
            >
              <div
                className={cn(
                  "absolute inset-0",
                  isProfit
                    ? "bg-[radial-gradient(ellipse_at_top,_hsl(142_76%_36%_/_0.08),_transparent_70%)]"
                    : "bg-[radial-gradient(ellipse_at_top,_hsl(0_84%_60%_/_0.08),_transparent_70%)]"
                )}
              />
              <CardContent className="pt-6 pb-6 relative">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-1">
                      Profit Brut Mensuel
                    </p>
                    <p
                      className={cn(
                        "text-4xl font-black tabular-nums",
                        isProfit ? "text-emerald-500" : "text-rose-500"
                      )}
                    >
                      {formatEur(result.profit)}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "p-3 rounded-xl",
                      isProfit ? "bg-emerald-500/10" : "bg-rose-500/10"
                    )}
                  >
                    {isProfit ? (
                      <TrendingUp className="h-6 w-6 text-emerald-500" />
                    ) : (
                      <TrendingDown className="h-6 w-6 text-rose-500" />
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    className={cn(
                      "border text-xs",
                      isProfit
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                    )}
                  >
                    Marge {result.margin.toFixed(1)}%
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {Math.round(result.premium).toLocaleString("fr-FR")} abonnés Premium
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Sub-metrics grid */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <ResultCard
              label="Revenue Mensuel"
              value={formatEur(result.revenue)}
              colorClass="text-primary"
            />
            <ResultCard
              label="Utilisateurs Premium"
              value={Math.round(result.premium).toLocaleString("fr-FR")}
              colorClass="text-cyan-500"
              icon={<Users className="h-4 w-4" />}
            />
            <ResultCard
              label="Coût Variable (IA)"
              value={formatEur(result.variable)}
              colorClass="text-amber-500"
              negative
            />
            <ResultCard
              label="Coût Fixe (Infra)"
              value={formatEur(result.fixed)}
              colorClass="text-muted-foreground"
              negative
            />
          </div>

          {/* Break-even progress */}
          <Card className="border-border bg-card">
            <CardContent className="pt-5 pb-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-medium">Point d&apos;Équilibre</p>
                  <InfoTooltip
                    content="Nombre d'utilisateurs totaux nécessaires pour que le profit brut soit ≥ 0. Calculé comme : Coût fixe ÷ (Marge par user). Si la barre est rouge et loin de 100%, votre modèle perd de l'argent à ce volume."
                    side="top"
                  />
                </div>
                <Badge variant="outline" className="font-mono text-xs">
                  {isFinite(result.breakeven)
                    ? result.breakeven.toLocaleString("fr-FR")
                    : "∞"}{" "}
                  users requis
                </Badge>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={cn(
                    "h-full rounded-full",
                    isProfit ? "bg-emerald-500" : "bg-primary"
                  )}
                  initial={{ width: 0 }}
                  animate={{ width: `${breakevenPct}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {breakevenPct >= 100
                  ? "✓ Seuil de rentabilité atteint"
                  : `${breakevenPct.toFixed(0)}% vers le seuil de rentabilité`}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Scenario comparison */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Comparaison de Scénarios</CardTitle>
          <CardDescription>
            Projection avec les paramètres actuels à 4 échelles de croissance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
            {SCENARIOS.map((s) => {
              const res = finopsService.simulate({
                total_users: s.users,
                premium_pct: premiumPct,
                price,
                ai_cost: aiCost,
                infra,
              });
              const active = totalUsers === s.users;
              const profit = res.profit > 0;
              return (
                <button
                  key={s.label}
                  onClick={() => setTotalUsers(s.users)}
                  className={cn(
                    "p-4 rounded-xl border text-left transition-all group",
                    active
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/40 hover:bg-muted/30"
                  )}
                >
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">
                    {s.label}
                  </p>
                  <p className="font-bold text-lg tabular-nums">
                    {s.users >= 1_000_000
                      ? "1M"
                      : s.users >= 1_000
                      ? `${s.users / 1000}k`
                      : s.users}
                  </p>
                  <p className="text-[10px] text-muted-foreground mb-3">utilisateurs</p>
                  <p
                    className={cn(
                      "text-sm font-bold tabular-nums",
                      profit ? "text-emerald-500" : "text-rose-500"
                    )}
                  >
                    {formatEur(res.profit)}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    marge {res.margin.toFixed(0)}%
                  </p>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

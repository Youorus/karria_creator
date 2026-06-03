"use client";

import { useState } from "react";
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from "@/shared/components/ui/card";
import { Input }   from "@/shared/components/ui/input";
import { Button }  from "@/shared/components/ui/button";
import { Badge }   from "@/shared/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/shared/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/shared/components/ui/table";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { Search, Trash2, AlertTriangle, ChevronLeft, ChevronRight } from "lucide-react";
import { DateRangeFilter, getDefaultDateRange, type DateRangeValue } from "./DateRangeFilter";
import { InfoTooltip } from "./InfoTooltip";
import { cn } from "@/lib/utils";
import { FEATURE_LABELS, PROVIDER_LABELS, type FeatureKey, type ProviderKey } from "../types";

// ─── Styles ───────────────────────────────────────────────────────────────────
const PROVIDER_STYLE: Record<ProviderKey, string> = {
  openai:     "bg-sky-500/10 text-sky-400 border-sky-500/20",
  gemini:     "bg-violet-500/10 text-violet-400 border-violet-500/20",
  elevenlabs: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  pdf_engine: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  qdrant:     "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  s3:         "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  postgresql: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  redis:      "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

const FEATURE_STYLE: Record<FeatureKey, string> = {
  coaching:         "bg-sky-500/10 text-sky-400",
  cv_analysis:      "bg-violet-500/10 text-violet-400",
  cv_generation:    "bg-cyan-500/10 text-cyan-400",
  matching:         "bg-emerald-500/10 text-emerald-400",
  image_generation: "bg-orange-500/10 text-orange-400",
  embeddings:       "bg-indigo-500/10 text-indigo-400",
  transcription:    "bg-amber-500/10 text-amber-500",
  storage:          "bg-rose-500/10 text-rose-400",
  infra:            "bg-muted/50 text-muted-foreground",
};

// ─── Demo data ────────────────────────────────────────────────────────────────
const FEATURES: FeatureKey[] = [
  "coaching","cv_analysis","cv_generation","matching",
  "image_generation","embeddings","transcription","storage","infra",
];
const PROVIDERS: ProviderKey[] = [
  "openai","gemini","elevenlabs","pdf_engine","qdrant","s3","postgresql","redis",
];

const DEMO_EVENTS = Array.from({ length:40 }, (_,i) => ({
  id:          `evt_${String(i+1).padStart(3,"0")}`,
  user_email:  ["sarah.j@example.com","marc.l@example.com","elena.d@example.com","thomas.m@example.com","julie.r@example.com"][i%5],
  feature:     FEATURES[i % FEATURES.length],
  provider:    PROVIDERS[i % PROVIDERS.length],
  tokens_used: Math.floor(500 + i*120),
  cost_eur:    parseFloat((0.03 + i*0.06).toFixed(5)),
  created_at:  new Date(Date.now() - i*3_600_000*2).toISOString(),
}));

const PAGE_SIZE = 10;

// ─── Component ────────────────────────────────────────────────────────────────
export function DataExplorerTab() {
  const [search,    setSearch]    = useState("");
  const [provider,  setProvider]  = useState("all");
  const [feature,   setFeature]   = useState("all");
  const [dateRange, setDateRange] = useState<DateRangeValue>(getDefaultDateRange());
  const [page,      setPage]      = useState(1);
  const [deleteId,  setDeleteId]  = useState<string | null>(null);

  const filtered = DEMO_EVENTS.filter((e) => {
    const matchSearch   = !search || e.user_email.toLowerCase().includes(search.toLowerCase());
    const matchProvider = provider === "all" || e.provider === provider;
    const matchFeature  = feature  === "all" || e.feature  === feature;
    const day           = e.created_at.split("T")[0];
    const matchDate     = (!dateRange.date_from || day >= dateRange.date_from) &&
                          (!dateRange.date_to   || day <= dateRange.date_to);
    return matchSearch && matchProvider && matchFeature && matchDate;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage   = Math.min(page, totalPages);
  const paginated  = filtered.slice((safePage-1)*PAGE_SIZE, safePage*PAGE_SIZE);

  const resetPage = (fn: (v:string)=>void) => (v:string) => { fn(v); setPage(1); };

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card className="border-border bg-card">
        <CardHeader>
          <div className="space-y-3 sm:space-y-4">

            {/* Title row */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm sm:text-base">Explorateur de Données</CardTitle>
                  <InfoTooltip
                    content="Chaque ligne = un événement de coût IA : une action utilisateur ayant appelé un provider externe. Filtrez pour isoler une feature problématique ou un utilisateur suspect."
                    side="right"
                  />
                </div>
                <CardDescription className="text-xs">
                  Log brut — {filtered.length} événement{filtered.length>1?"s":""} dans la période.
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="shrink-0 w-full sm:w-auto text-rose-500 border-rose-500/20 hover:bg-rose-500/10 hover:text-rose-400"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Purger les anciens logs
              </Button>
            </div>

            {/* Date range */}
            <DateRangeFilter value={dateRange} onChange={(v)=>{ setDateRange(v); setPage(1); }} />

            {/* Filters — stacked on mobile */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <div className="relative w-full sm:flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  placeholder="Filtrer par email..."
                  className="pl-9 h-9 text-sm"
                  value={search}
                  onChange={(e)=>{ setSearch(e.target.value); setPage(1); }}
                />
              </div>
              <div className="grid grid-cols-2 sm:flex gap-2 sm:gap-3">
                <Select value={provider} onValueChange={resetPage(setProvider)}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="Provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous providers</SelectItem>
                    {PROVIDERS.map(p=><SelectItem key={p} value={p}>{PROVIDER_LABELS[p]}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={feature} onValueChange={resetPage(setFeature)}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="Feature" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes features</SelectItem>
                    {FEATURES.map(f=><SelectItem key={f} value={f}>{FEATURE_LABELS[f]}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="px-0 sm:px-6">

          {/* ── Mobile: card list ─────────────────────────────────────────── */}
          <div className="sm:hidden divide-y divide-border">
            {paginated.length === 0 ? (
              <p className="text-center text-muted-foreground text-sm py-8">Aucun événement trouvé.</p>
            ) : paginated.map((e) => (
              <div key={e.id} className="px-4 py-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{e.user_email}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">
                      {new Date(e.created_at).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-bold font-mono text-sm">{e.cost_eur.toFixed(4)}€</span>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10" onClick={()=>setDeleteId(e.id)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={cn("text-[10px] border-0", FEATURE_STYLE[e.feature as FeatureKey] ?? "bg-muted text-muted-foreground")}>
                    {FEATURE_LABELS[e.feature as FeatureKey]??e.feature}
                  </Badge>
                  <Badge className={cn("text-[10px] border", PROVIDER_STYLE[e.provider as ProviderKey] ?? "bg-muted text-muted-foreground border-border")}>
                    {PROVIDER_LABELS[e.provider as ProviderKey]??e.provider}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground font-mono">{e.tokens_used.toLocaleString("fr-FR")} tokens</span>
                </div>
              </div>
            ))}
          </div>

          {/* ── Desktop: table ────────────────────────────────────────────── */}
          <div className="hidden sm:block overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-32">Date & Heure</TableHead>
                  <TableHead>Utilisateur</TableHead>
                  <TableHead><span className="flex items-center gap-1.5">Feature<InfoTooltip content="Fonctionnalité déclenchant l'appel IA." side="top"/></span></TableHead>
                  <TableHead><span className="flex items-center gap-1.5">Provider<InfoTooltip content="Service externe facturé pour cet appel." side="top"/></span></TableHead>
                  <TableHead className="text-right"><span className="flex items-center justify-end gap-1.5">Tokens<InfoTooltip content="Volume de traitement consommé (tokens, caractères ou Mo selon le provider)." side="top"/></span></TableHead>
                  <TableHead className="text-right"><span className="flex items-center justify-end gap-1.5">Coût €<InfoTooltip content="Coût réel en euros, converti au taux configuré dans Paramètres." side="top"/></span></TableHead>
                  <TableHead className="w-10"/>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.length===0?(
                  <TableRow><TableCell colSpan={7} className="h-20 text-center text-muted-foreground">Aucun événement trouvé.</TableCell></TableRow>
                ):paginated.map((e)=>(
                  <TableRow key={e.id} className="hover:bg-muted/20">
                    <TableCell className="text-xs text-muted-foreground font-mono whitespace-nowrap">
                      {new Date(e.created_at).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}
                    </TableCell>
                    <TableCell className="text-sm max-w-[180px] truncate">{e.user_email}</TableCell>
                    <TableCell>
                      <Badge className={cn("text-[10px] border-0", FEATURE_STYLE[e.feature as FeatureKey]??"bg-muted text-muted-foreground")}>
                        {FEATURE_LABELS[e.feature as FeatureKey]??e.feature}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn("text-[10px] border", PROVIDER_STYLE[e.provider as ProviderKey]??"bg-muted text-muted-foreground border-border")}>
                        {PROVIDER_LABELS[e.provider as ProviderKey]??e.provider}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">{e.tokens_used.toLocaleString("fr-FR")}</TableCell>
                    <TableCell className="text-right font-mono text-sm font-semibold">{e.cost_eur.toFixed(5)}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10" onClick={()=>setDeleteId(e.id)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages>1 && (
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border px-4 sm:px-0">
              <p className="text-xs sm:text-sm text-muted-foreground">
                {filtered.length} résultat{filtered.length>1?"s":""} · {safePage}/{totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled={safePage===1} onClick={()=>setPage(safePage-1)} className="h-8">
                  <ChevronLeft className="h-4 w-4"/>
                  <span className="hidden sm:inline ml-1">Précédent</span>
                </Button>
                <Button variant="outline" size="sm" disabled={safePage===totalPages} onClick={()=>setPage(safePage+1)} className="h-8">
                  <span className="hidden sm:inline mr-1">Suivant</span>
                  <ChevronRight className="h-4 w-4"/>
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={(o)=>!o&&setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-rose-500" />
              Supprimer cet événement ?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Action irréversible. L&apos;événement{" "}
              <span className="font-mono text-foreground">{deleteId}</span> sera définitivement supprimé.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction className="bg-rose-500 hover:bg-rose-600 text-white" onClick={()=>setDeleteId(null)}>
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

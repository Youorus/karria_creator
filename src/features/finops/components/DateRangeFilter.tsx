"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Badge } from "@/shared/components/ui/badge";
import { cn } from "@/lib/utils";
import { Calendar } from "lucide-react";

export interface DateRangeValue {
  date_from: string;
  date_to: string;
}

function toISO(d: Date): string {
  return d.toISOString().split("T")[0];
}

function offsetDays(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return toISO(d);
}

interface Preset {
  key: string;
  label: string;
  get: () => DateRangeValue;
}

const PRESETS: Preset[] = [
  {
    key: "today",
    label: "Auj.",
    get: () => { const d = toISO(new Date()); return { date_from: d, date_to: d }; },
  },
  {
    key: "7d",
    label: "7j",
    get: () => ({ date_from: offsetDays(6), date_to: toISO(new Date()) }),
  },
  {
    key: "30d",
    label: "30j",
    get: () => ({ date_from: offsetDays(29), date_to: toISO(new Date()) }),
  },
  {
    key: "90d",
    label: "90j",
    get: () => ({ date_from: offsetDays(89), date_to: toISO(new Date()) }),
  },
];

interface DateRangeFilterProps {
  value: DateRangeValue;
  onChange: (v: DateRangeValue) => void;
  className?: string;
}

export function DateRangeFilter({ value, onChange, className }: DateRangeFilterProps) {
  const [activeKey, setActiveKey] = useState("30d");
  const [showCustom, setShowCustom] = useState(false);
  const [tmpFrom, setTmpFrom] = useState(value.date_from);
  const [tmpTo,   setTmpTo]   = useState(value.date_to);

  const applyPreset = (p: Preset) => {
    setActiveKey(p.key);
    setShowCustom(false);
    onChange(p.get());
  };

  const applyCustom = () => {
    if (tmpFrom && tmpTo && tmpFrom <= tmpTo) {
      onChange({ date_from: tmpFrom, date_to: tmpTo });
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      {/* Preset pills row — scrollable on very small screens */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <div className="flex items-center gap-0.5 rounded-lg border border-border bg-muted/40 p-1 shrink-0">
          {PRESETS.map((p) => (
            <Button
              key={p.key}
              variant="ghost"
              size="sm"
              onClick={() => applyPreset(p)}
              className={cn(
                "h-7 px-2.5 sm:px-3 text-xs rounded-md transition-all font-medium whitespace-nowrap",
                activeKey === p.key && !showCustom
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {p.label}
            </Button>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => { setShowCustom((v) => !v); if (!showCustom) setActiveKey(""); }}
            className={cn(
              "h-7 px-2.5 sm:px-3 text-xs rounded-md gap-1 transition-all font-medium whitespace-nowrap",
              showCustom
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}
          >
            <Calendar className="h-3 w-3 shrink-0" />
            <span className="hidden sm:inline">Période</span>
          </Button>
        </div>

        {/* Range badge — hidden when custom is open */}
        {!showCustom && (
          <Badge variant="secondary" className="text-[10px] font-mono text-muted-foreground whitespace-nowrap shrink-0">
            {value.date_from} → {value.date_to}
          </Badge>
        )}
      </div>

      {/* Custom date inputs — stacks on mobile */}
      {showCustom && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 animate-in fade-in-0 slide-in-from-top-1 duration-150">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Input
              type="date"
              value={tmpFrom}
              max={tmpTo || toISO(new Date())}
              onChange={(e) => setTmpFrom(e.target.value)}
              className="h-8 flex-1 sm:w-36 text-xs font-mono"
            />
            <span className="text-xs text-muted-foreground select-none shrink-0">→</span>
            <Input
              type="date"
              value={tmpTo}
              min={tmpFrom}
              max={toISO(new Date())}
              onChange={(e) => setTmpTo(e.target.value)}
              className="h-8 flex-1 sm:w-36 text-xs font-mono"
            />
          </div>
          <Button
            size="sm"
            onClick={applyCustom}
            disabled={!tmpFrom || !tmpTo || tmpFrom > tmpTo}
            className="h-8 text-xs w-full sm:w-auto"
          >
            Appliquer
          </Button>
        </div>
      )}
    </div>
  );
}

export function getDefaultDateRange(): DateRangeValue {
  return { date_from: offsetDays(29), date_to: toISO(new Date()) };
}

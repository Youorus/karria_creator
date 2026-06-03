"use client";

import { Company } from "../types";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Edit, ExternalLink, Trash2, Eye, Calendar } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface CompanyMobileCardProps {
  company: Company;
  onEdit: (company: Company) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export function CompanyMobileCard({ company, onEdit, onDelete, onView }: CompanyMobileCardProps) {
  return (
    <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-md">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {company.logo ? (
              <img src={company.logo} alt={company.name} className="h-10 w-10 rounded-lg object-contain border bg-white p-1" />
            ) : (
              <div className="h-10 w-10 rounded-lg border bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground uppercase">
                {company.name.substring(0, 2)}
              </div>
            )}
            <div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 leading-tight">
                {company.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={company.is_active ? "default" : "secondary"} className={`text-[10px] px-1.5 py-0 ${company.is_active ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/20" : "bg-slate-500/15 text-slate-500 border-slate-500/20"}`}>
                  {company.is_active ? "Actif" : "Inactif"}
                </Badge>
                {company.website && (
                  <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-primary">
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-dashed flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {format(new Date(company.created_at), "dd/MM/yy", { locale: fr })}
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onView(company.id)}>
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-amber-500" onClick={() => onEdit(company)}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-rose-500" onClick={() => onDelete(company.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/components/ui/table";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Edit, ExternalLink, MoreVertical, Trash2, Eye } from "lucide-react";
import { Company } from "../types";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/shared/components/ui/dropdown-menu";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";

interface CompanyTableProps {
  companies: Company[];
  onEdit: (company: Company) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export function CompanyTable({ companies, onEdit, onDelete, onView }: CompanyTableProps) {
  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <Table className="min-w-[800px]">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-12"></TableHead>
              <TableHead>
                <div className="flex items-center gap-1.5">
                  Nom
                  <InfoTooltip content="Représente l'identité légale de l'entreprise dans le référentiel. Doit être unique et sans fautes. En cas de doublon, fusionnez les fiches ou supprimez la moins complète." />
                </div>
              </TableHead>
              <TableHead>Website</TableHead>
              <TableHead>
                <div className="flex items-center gap-1.5">
                  Statut
                  <InfoTooltip content="Indique si l'entreprise est actuellement visible et exploitable sur la plateforme. Vert (Actif) signifie que les offres sont publiables, Gris (Inactif) qu'elle est archivée. Basculez en actif après avoir vérifié le logo et le site web." />
                </div>
              </TableHead>
              <TableHead>Création</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {companies.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                  Aucune entreprise trouvée
                </TableCell>
              </TableRow>
            ) : (
              companies.map((company) => (
                <TableRow key={company.id} className="group transition-colors">
                  <TableCell>
                    {company.logo ? (
                      <img src={company.logo} alt={company.name} className="h-8 w-8 rounded-md object-contain border bg-white" />
                    ) : (
                      <div className="h-8 w-8 rounded-md border bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground uppercase">
                        {company.name.substring(0, 2)}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-semibold text-slate-900 dark:text-slate-100">
                    {company.name}
                  </TableCell>
                  <TableCell>
                    {company.website ? (
                      <a 
                        href={company.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline flex items-center gap-1 text-sm"
                      >
                        {new URL(company.website).hostname}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-muted-foreground text-xs">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={company.is_active ? "default" : "secondary"} className={company.is_active ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/20" : "bg-slate-500/15 text-slate-500 border-slate-500/20"}>
                      {company.is_active ? "Actif" : "Inactif"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {format(new Date(company.created_at), "dd MMM yyyy", { locale: fr })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onView(company.id)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(company)}>
                        <Edit className="h-4 w-4 text-amber-500" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onDelete(company.id)}>
                        <Trash2 className="h-4 w-4 text-rose-500" />
                      </Button>
                    </div>
                    <div className="group-hover:hidden">
                       <MoreVertical className="h-4 w-4 ml-auto text-muted-foreground" />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

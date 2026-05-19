import { useState } from "react";
import { Check, Copy, MoreHorizontal, Edit, Eye, Trash2, Send } from "lucide-react";
import { CreatorProfile, CreatorStatus } from "../types";
import { CreatorStatusBadge } from "./CreatorStatusBadge";
import { SocialPlatformBadge } from "../../social-leads/components/SocialPlatformBadge";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import Link from "next/link";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";

interface CreatorTableRowProps {
  creator: CreatorProfile;
  onDelete: (id: string) => void;
  onRowDoubleClick?: (id: string) => void;
}

export function CreatorTableRow({ creator, onDelete, onRowDoubleClick }: CreatorTableRowProps) {
  // Mocked data for the missing fields in CreatorProfile
  const mockPlatform = (creator.id.length % 2 === 0 ? "TIKTOK" : "INSTAGRAM") as any;
  const mockFollowers = (Math.floor(Math.random() * 500) + 50) + "k";
  const mockEngagement = (Math.random() * 5 + 1).toFixed(1) + "%";

  return (
    <tr 
      className="group transition-colors hover:bg-accent/50 cursor-pointer border-b border-border/50"
      onClick={() => onRowDoubleClick && onRowDoubleClick(creator.id)}
    >
      <td className="p-4 align-middle font-medium">
        <div className="flex items-center gap-3">
          <AppAvatar 
            name={creator.full_name} 
            src={undefined} 
            className="h-10 w-10 border border-border"
          />
          <div className="flex flex-col">
            <span className="font-bold text-foreground">{creator.full_name}</span>
            <span className="text-xs text-muted-foreground font-normal">{creator.email}</span>
          </div>
        </div>
      </td>
      <td className="p-4 align-middle">
        <SocialPlatformBadge platform={mockPlatform} />
      </td>
      <td className="p-4 align-middle font-semibold text-sm">
        {mockFollowers}
      </td>
      <td className="p-4 align-middle font-semibold text-sm text-primary">
        {mockEngagement}
      </td>
      <td className="p-4 align-middle">
        <CreatorStatusBadge status={creator.status} />
      </td>
      <td className="p-4 align-middle text-right">
        <div className="flex items-center justify-end gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-primary"
            onClick={(e) => { e.stopPropagation(); /* Logic for contact */ }}
          >
            <Send className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={`/creators/${creator.id}`} className="flex items-center cursor-pointer">
                  <Eye className="mr-2 h-4 w-4" /> Voir profil
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/creators/${creator.id}/edit`} className="flex items-center cursor-pointer">
                  <Edit className="mr-2 h-4 w-4" /> Modifier
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-destructive focus:text-destructive cursor-pointer"
                onClick={(e) => { e.stopPropagation(); onDelete(creator.id); }}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}

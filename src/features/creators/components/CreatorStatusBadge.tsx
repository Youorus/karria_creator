import { Badge } from "@/shared/components/ui/badge";
import { CreatorStatus } from "../types";
import { cn } from "@/lib/utils";

interface CreatorStatusBadgeProps {
  status: CreatorStatus;
  className?: string;
}

const statusMap: Record<CreatorStatus, { label: string; className: string }> = {
  ACTIVE: { 
    label: "Onboardé", 
    className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
  },
  PENDING: { 
    label: "En attente", 
    className: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" 
  },
  PAUSED: { 
    label: "Contacté", 
    className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" 
  },
  DISABLED: { 
    label: "Refusé", 
    className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" 
  },
};

export function CreatorStatusBadge({ status, className }: CreatorStatusBadgeProps) {
  const config = statusMap[status] || statusMap.PENDING;
  
  return (
    <Badge variant="outline" className={cn("font-medium border-transparent", config.className, className)}>
      {config.label}
    </Badge>
  );
}

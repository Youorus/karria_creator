"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { UserUsageAnalytics, SubscriptionPlan, getPlanDisplayName, isPlanFree } from "../types";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { Badge } from "@/shared/components/ui/badge";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TopConsumersProps {
  consumers: UserUsageAnalytics["top_consumers"] | undefined;
  plans: SubscriptionPlan[] | undefined;
  isLoading: boolean;
}

export function TopConsumers({ consumers, plans, isLoading }: TopConsumersProps) {
  return (
    <Card className="border-border/50 bg-card/60 backdrop-blur-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <CardTitle className="text-base font-bold">Top 5 Consommateurs</CardTitle>
          <InfoTooltip content="Représente les utilisateurs les plus actifs en termes de volume brut de requêtes. Identifiez ici vos 'power users' ou d'éventuels robots non détectés. Contactez-les pour obtenir des retours d'expérience ou proposer des offres sur-mesure." />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-muted"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-4 w-32 bg-muted rounded"></div>
                  <div className="h-3 w-20 bg-muted rounded"></div>
                </div>
              </div>
            ))
          ) : (
            consumers?.map((user, index) => {
              // Defensive: plan_code can be null if user has no active subscription
              const planName = getPlanDisplayName(user.plan_code, plans);
              const isFree   = isPlanFree(user.plan_code, plans);
              
              return (
                <motion.div
                  key={user.email}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <AppAvatar name={user.email} className="h-10 w-10 border-2 border-background" />
                      <div className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-primary text-[10px] font-black flex items-center justify-center text-white border-2 border-background">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-bold truncate max-w-[140px] sm:max-w-none">{user.email}</span>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10px] py-0 px-1.5 font-bold",
                            !isFree && "bg-amber-500/10 text-amber-500 border-amber-500/20"
                          )}
                        >
                          {planName}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-black text-primary">{(user.total_used ?? 0).toLocaleString("fr-FR")}</div>
                    <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">requêtes</div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}

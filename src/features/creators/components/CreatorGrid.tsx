import { CreatorProfile } from "../types";
import { CreatorStatusBadge } from "./CreatorStatusBadge";
import { SocialPlatformBadge } from "../../social-leads/components/SocialPlatformBadge";
import { Card, CardContent, CardFooter } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import { Send, Eye, MoreHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

interface CreatorGridProps {
  creators: CreatorProfile[];
  onDelete: (id: string) => void;
}

export function CreatorGrid({ creators, onDelete }: CreatorGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {creators.map((creator, index) => {
        const mockPlatform = (creator.id.length % 2 === 0 ? "TIKTOK" : "INSTAGRAM") as any;
        const mockFollowers = (Math.floor(Math.random() * 500) + 50) + "k";
        const mockEngagement = (Math.random() * 5 + 1).toFixed(1) + "%";

        return (
          <motion.div
            key={creator.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className="overflow-hidden border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
              <CardContent className="pt-8 pb-6 flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <AppAvatar 
                    name={creator.full_name} 
                    src={undefined} 
                    className="h-24 w-24 border-2 border-primary/10"
                  />
                  <div className="absolute -bottom-2 -right-2">
                    <SocialPlatformBadge platform={mockPlatform} className="shadow-lg" />
                  </div>
                </div>
                
                <h3 className="font-bold text-lg leading-tight mb-1">{creator.full_name}</h3>
                <p className="text-xs text-muted-foreground mb-4">{creator.email}</p>
                
                <div className="flex items-center gap-4 w-full justify-center mb-6">
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-bold">{mockFollowers}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Abonnés</span>
                  </div>
                  <div className="h-8 w-px bg-border"></div>
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-bold text-primary">{mockEngagement}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Engagement</span>
                  </div>
                </div>

                <CreatorStatusBadge status={creator.status} />
              </CardContent>
              <CardFooter className="p-4 pt-0 gap-2">
                <Button variant="default" className="flex-1 h-9 glow-primary" asChild>
                  <Link href={`/creators/${creator.id}`}>
                    <Eye className="h-4 w-4 mr-2" /> Voir profil
                  </Link>
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9 text-primary hover:bg-primary/5 hover:text-primary">
                  <Send className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

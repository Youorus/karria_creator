"use client";

import { useAuth } from "@/providers/auth-provider";
import { KarriaIcon } from "@/shared/components/ui/KarriaIcon";
import { Button } from "@/shared/components/ui/button";
import { motion } from "framer-motion";
import { Search, Send, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const { user } = useAuth();
  const router = useRouter();

  const steps = [
    {
      title: "Trouvez des créateurs",
      description: "Explorez notre base de données qualifiée et trouvez les profils qui correspondent à vos besoins.",
      icon: Search,
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      title: "Contactez-les",
      description: "Envoyez des propositions personnalisées et gérez vos échanges directement depuis la plateforme.",
      icon: Send,
      color: "bg-cyan-500/10 text-cyan-500",
    },
    {
      title: "Onboardez-les",
      description: "Intégrez-les à vos campagnes Karria et suivez leur performance en temps réel.",
      icon: Users,
      color: "bg-indigo-500/10 text-indigo-500",
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-12"
      >
        <KarriaIcon className="h-20 w-20 text-primary animate-pulse" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-2xl space-y-4 mb-16"
      >
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
          Bienvenue sur Karria Creator Space, <span className="text-primary">{user?.email?.split('@')[0] || "Créateur"}</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          La plateforme premium pour gérer vos collaborations et faire rayonner la marque Karria.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full mb-16">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            className="p-6 rounded-2xl bg-card border border-border hover:shadow-xl hover:shadow-primary/5 transition-all group"
          >
            <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <step.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <Button 
          size="lg" 
          className="h-14 px-10 text-lg font-bold rounded-full shadow-lg shadow-primary/20 glow-primary"
          onClick={() => router.push("/dashboard")}
        >
          Commencer <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </motion.div>
    </div>
  );
}

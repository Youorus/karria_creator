"use client";

import { AppSidebar } from "@/shared/components/layout/AppSidebar";
import { AppTopbar } from "@/shared/components/layout/AppTopbar";
import { useAuth } from "@/providers/auth-provider";
import { Loader2, ShieldAlert } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-background p-6 text-center">
        <div className="h-16 w-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-6">
          <ShieldAlert className="h-8 w-8 text-destructive" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Accès non autorisé</h2>
        <p className="text-muted-foreground max-w-sm mb-8">
          Vous devez être connecté pour accéder à votre espace Creator.
        </p>
        <Button onClick={() => window.location.href = "/login"} className="glow-primary">
          Aller à la connexion
        </Button>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AppSidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <AppTopbar />
        <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-transparent">
          <div className="container max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

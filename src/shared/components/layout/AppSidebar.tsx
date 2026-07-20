"use client";

import { useAuth } from "@/providers/auth-provider";
import { Button } from "@/shared/components/ui/button";
import {
  LayoutDashboard,
  Users,
  Building2,
  Zap,
  MessageCircle,
  MessagesSquare,
  Settings,
  Shield,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  Activity,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/shared/components/ui/sheet";
import { KarriaIcon } from "@/shared/components/ui/KarriaIcon";
import { KarriaFullLogo } from "@/shared/components/ui/KarriaFullLogo";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/shared/components/ui/tooltip";
import { AppAvatar } from "@/shared/components/avatar/AppAvatar";
import { useSupportConversations } from "@/features/support/hooks/use-support";
import { isAwaitingReply } from "@/features/support/utils";

export const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Support", href: "/support", icon: MessagesSquare },
  { name: "Créateurs", href: "/creators", icon: Users },
  { name: "Entreprises", href: "/companies", icon: Building2 },
  { name: "Consommation", href: "/user-usage", icon: Activity },
  { name: "Campagnes", href: "/campaigns", icon: Zap },
  { name: "Messages", href: "/social-leads", icon: MessageCircle },
  { name: "Paramètres", href: "/settings", icon: Settings },
  { name: "Affiliation", href: "/affiliates", icon: Share2 },
  { name: "Admin",      href: "/admin",          icon: Shield   },
  { name: "FinOps",     href: "/admin/finops",   icon: Activity },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { data: supportInbox } = useSupportConversations({ limit: 100 });
  const pendingSupportCount = supportInbox?.items.filter(isAwaitingReply).length ?? 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <TooltipProvider delayDuration={0}>
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 64 : 240 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="hidden lg:flex flex-col h-screen bg-card border-r border-border relative z-30"
      >
        {/* Logo Section */}
        <div className="h-16 flex items-center px-4 mb-4">
          <Link href="/dashboard" className="flex items-center">
            <AnimatePresence mode="wait">
              {isCollapsed ? (
                <motion.div
                  key="icon"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <KarriaIcon className="h-8 w-8 text-gray-950 dark:text-white transition-colors duration-200" />
                </motion.div>
              ) : (
                <motion.div
                  key="full"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <KarriaFullLogo className="h-10 w-auto text-gray-950 dark:text-white transition-colors duration-200" />
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            
            const NavItem = (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center h-10 px-3 rounded-md transition-all duration-150 relative group",
                  isActive 
                    ? "bg-primary/10 text-primary border-l-2 border-primary" 
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <span className="relative shrink-0">
                  <item.icon className={cn("h-5 w-5", isCollapsed ? "mx-auto" : "mr-3")} />
                  {isCollapsed && item.href === "/support" && pendingSupportCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-destructive" />
                  )}
                </span>
                {!isCollapsed && <span className="font-medium text-sm whitespace-nowrap">{item.name}</span>}
                {!isCollapsed && item.href === "/support" && pendingSupportCount > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[11px] font-bold text-destructive-foreground">
                    {pendingSupportCount > 9 ? "9+" : pendingSupportCount}
                  </span>
                )}
              </Link>
            );

            if (isCollapsed) {
              return (
                <Tooltip key={item.name}>
                  <TooltipTrigger asChild>
                    {NavItem}
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    {item.name}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return NavItem;
          })}
        </nav>

        {/* User & Toggle Section */}
        <div className="p-3 mt-auto border-t border-border">
          <div className={cn("flex items-center mb-4", isCollapsed ? "justify-center" : "space-x-3")}>
            <AppAvatar 
              name={user?.email || "User"} 
              className="h-8 w-8"
            />
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold truncate">{user?.email?.split('@')[0] || "Admin"}</span>
                <span className="text-xs text-muted-foreground truncate capitalize">{user?.role?.toLowerCase() || "Admin"}</span>
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            className={cn(
              "w-full h-10 text-muted-foreground hover:text-destructive hover:bg-destructive/10",
              isCollapsed ? "px-0" : "justify-start px-3"
            )}
            onClick={() => logout()}
          >
            <LogOut className={cn("h-5 w-5", isCollapsed ? "mx-auto" : "mr-3")} />
            {!isCollapsed && <span className="text-sm font-medium">Déconnexion</span>}
          </Button>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute -right-3 top-20 h-6 w-6 rounded-full border border-border bg-card flex items-center justify-center hover:bg-accent transition-colors"
          >
            {isCollapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
          </button>
        </div>
      </motion.aside>
    </TooltipProvider>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const [open, setOpen] = useState(false);
  const { data: supportInbox } = useSupportConversations({ limit: 100 });
  const pendingSupportCount = supportInbox?.items.filter(isAwaitingReply).length ?? 0;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] p-0 flex flex-col bg-card">
        <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
        <div className="h-16 flex items-center px-6 border-b border-border">
          <KarriaFullLogo className="h-8 w-auto text-gray-950 dark:text-white" />
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center h-12 px-4 rounded-md transition-all duration-150",
                  isActive
                    ? "bg-primary/10 text-primary border-l-2 border-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5 mr-3" />
                <span className="font-medium">{item.name}</span>
                {item.href === "/support" && pendingSupportCount > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[11px] font-bold text-destructive-foreground">
                    {pendingSupportCount > 9 ? "9+" : pendingSupportCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-3 mb-4 px-2">
            <AppAvatar name={user?.email || "User"} className="h-10 w-10" />
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold truncate">{user?.email?.split('@')[0] || "Admin"}</span>
              <span className="text-xs text-muted-foreground truncate">{user?.role || "Admin"}</span>
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={() => {
              setOpen(false);
              logout();
            }}
          >
            <LogOut className="h-5 w-5 mr-3" />
            <span>Déconnexion</span>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

"use client";

import { useAuth } from "@/providers/auth-provider";
import { ThemeToggle } from "./ThemeToggle";
import { UserMenu } from "./UserMenu";
import { MobileNav } from "./AppSidebar";
import { Input } from "@/shared/components/ui/input";
import { Search, Bell } from "lucide-react";
import { usePathname } from "next/navigation";
import { navigation } from "./AppSidebar";

export function AppTopbar() {
  const { user } = useAuth();
  const pathname = usePathname();

  const getPageTitle = () => {
    const item = navigation.find(item => item.href === pathname || (item.href !== "/dashboard" && pathname.startsWith(item.href)));
    return item ? item.name : "Karria Creator";
  };

  return (
    <header className="h-16 border-b bg-background px-4 md:px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left: Title & Mobile Nav */}
      <div className="flex items-center space-x-4">
        <MobileNav />
        <h1 className="font-semibold text-lg hidden sm:block">
          {getPageTitle()}
        </h1>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-md px-4 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Rechercher..." 
            className="pl-10 h-9 bg-accent/50 border-none focus-visible:ring-1 focus-visible:ring-primary/50"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center space-x-2 md:space-x-4">
        <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-accent">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border-2 border-background" />
        </button>
        <ThemeToggle />
        {user && <UserMenu user={user as any} />}
      </div>
    </header>
  );
}

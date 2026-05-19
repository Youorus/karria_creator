import { LoginForm } from "@/features/auth/components/LoginForm";
import { KarriaFullLogo } from "@/shared/components/ui/KarriaFullLogo";
import { ThemeToggle } from "@/shared/components/layout/ThemeToggle";
import { Check } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-background overflow-hidden">
      {/* Left Column: Branding (Desktop Only) */}
      <div className="hidden lg:flex lg:w-[40%] bg-gradient-karria relative flex-col justify-between p-12 text-white overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
        
        <div className="relative z-10 animate-in fade-in slide-in-from-left-8 duration-700">
          <KarriaFullLogo className="h-14 w-auto text-white mb-8" />
          <h2 className="text-4xl font-bold tracking-tight mb-4 leading-tight">
            Le programme Creator <br /> de Karria
          </h2>
          <p className="text-lg text-slate-300 max-w-md">
            Rejoignez des milliers de créateurs qui collaborent avec Karria pour booster leur visibilité et leurs revenus.
          </p>
        </div>

        <div className="relative z-10 space-y-6 animate-in fade-in slide-in-from-left-12 duration-1000 delay-300">
          <div className="flex items-center space-x-4 group">
            <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
              <Check className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-medium text-slate-200">Trouvez des opportunités de collaboration</span>
          </div>
          <div className="flex items-center space-x-4 group">
            <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
              <Check className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-medium text-slate-200">Gérez vos campagnes en un seul endroit</span>
          </div>
          <div className="flex items-center space-x-4 group">
            <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
              <Check className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-medium text-slate-200">Développez votre audience avec Karria</span>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-400">
          © {new Date().getFullYear()} Karria Inc. Tous droits réservés.
        </div>
      </div>

      {/* Right Column: Login Form */}
      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-6 right-6 z-20">
          <ThemeToggle />
        </div>

        {/* Mobile Header */}
        <div className="lg:hidden h-40 bg-gradient-karria flex items-center justify-center p-6 text-white overflow-hidden relative">
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px]"></div>
           <KarriaFullLogo className="h-10 w-auto text-white relative z-10" />
        </div>

        <div className="flex-1 flex items-center justify-center p-8 sm:p-12">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}

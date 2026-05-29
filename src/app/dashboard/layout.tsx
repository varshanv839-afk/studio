
'use client';

import { Navigation, MobileNav } from "@/components/Navigation";
import { StatusIndicator } from "@/components/StatusIndicator";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { Globe } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { language, setLanguage } = useLanguage();
  const t = (key: keyof typeof translations['English']) => translations[language]?.[key] || translations['English'][key];

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-border flex items-center justify-between px-6 md:px-10 sticky top-0 bg-background/80 backdrop-blur-md z-40">
          <div className="md:hidden flex items-center gap-2">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="font-bold text-white text-xs">GW</span>
            </div>
            <span className="font-headline font-bold text-lg">GuardWise</span>
          </div>
          <div className="hidden md:block">
            <h2 className="text-sm font-medium text-muted-foreground">{t('securityCenter')}</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full border border-border">
              <Globe className="w-4 h-4 text-primary" />
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent border-none text-sm font-bold focus:ring-0 outline-none cursor-pointer"
              >
                <option value="English">English</option>
                <option value="Kannada">Kannada</option>
                <option value="Hindi">Hindi</option>
                <option value="Spanish">Spanish</option>
                <option value="Bengali">Bengali</option>
                <option value="Tamil">Tamil</option>
                <option value="Telugu">Telugu</option>
              </select>
            </div>
            <StatusIndicator />
            <div className="w-10 h-10 bg-muted rounded-full overflow-hidden border border-border">
              <img src="https://picsum.photos/seed/user1/100/100" alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 md:p-10 pb-24 md:pb-10 overflow-auto">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}

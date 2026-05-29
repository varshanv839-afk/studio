
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Shield, 
  Search, 
  MessageSquare, 
  History, 
  BookOpen, 
  AlertTriangle, 
  LayoutDashboard,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

export function Navigation() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const t = (key: keyof typeof translations['English']) => translations[language]?.[key] || translations['English'][key];

  const navItems = [
    { name: t('dashboard'), href: "/dashboard", icon: LayoutDashboard },
    { name: t('linkScanner'), href: "/scanner", icon: Search },
    { name: t('securityAdvisor'), href: "/advisor", icon: MessageSquare },
    { name: t('transactions'), href: "/transactions", icon: ShieldCheck },
    { name: t('vault'), href: "/vault", icon: History },
    { name: t('tips'), href: "/tips", icon: BookOpen },
  ];

  return (
    <div className="w-64 bg-card border-r border-border h-screen flex flex-col sticky top-0 shrink-0 hidden md:flex">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Shield className="text-white w-6 h-6" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">GuardWise AI</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-white shadow-md shadow-primary/20" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "group-hover:text-primary")} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <Link 
          href="/report" 
          className="flex items-center justify-center gap-2 w-full py-4 bg-destructive text-destructive-foreground rounded-xl font-bold hover:bg-destructive/90 transition-colors shadow-lg shadow-destructive/20 active:scale-95"
        >
          <AlertTriangle className="w-5 h-5" />
          {t('reportScam')}
        </Link>
      </div>
    </div>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const t = (key: keyof typeof translations['English']) => translations[language]?.[key] || translations['English'][key];

  const navItems = [
    { name: t('dashboard'), href: "/dashboard", icon: LayoutDashboard },
    { name: t('linkScanner'), href: "/scanner", icon: Search },
    { name: t('securityAdvisor'), href: "/advisor", icon: MessageSquare },
    { name: t('transactions'), href: "/transactions", icon: ShieldCheck },
    { name: t('vault'), href: "/vault", icon: History },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 px-2 py-2">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 p-2 rounded-lg transition-all",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] font-medium">{item.name.split(' ')[0]}</span>
            </Link>
          );
        })}
        <Link
          href="/report"
          className="flex flex-col items-center gap-1 p-2 rounded-lg text-destructive"
        >
          <AlertTriangle className="w-6 h-6" />
          <span className="text-[10px] font-medium">Report</span>
        </Link>
      </div>
    </div>
  );
}

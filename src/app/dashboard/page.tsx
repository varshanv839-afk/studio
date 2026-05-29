
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, ShieldAlert, TrendingUp, Search, MessageSquare, Lock, Clock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { formatDistanceToNow } from "date-fns";

export default function DashboardPage() {
  const { language } = useLanguage();
  const db = useFirestore();
  const t = (key: keyof typeof translations['English']) => translations[language]?.[key] || translations['English'][key];
  
  const logsQuery = db ? query(collection(db, 'logs'), orderBy('timestamp', 'desc'), limit(5)) : null;
  const { data: logs, loading } = useCollection(logsQuery);

  const safetyScore = 92;

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="space-y-2">
        <h1 className="text-4xl font-headline font-bold tracking-tight">{t('welcome')}</h1>
        <p className="text-muted-foreground text-lg">Your digital world is safe. We've scanned {logs?.length || 0} threats in the last 24 hours.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-primary/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
          <CardHeader>
            <CardTitle className="text-2xl font-headline flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-primary" />
              {t('trustGauge')}
            </CardTitle>
            <CardDescription>Your overall safety score based on recent activity</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center py-10">
            <div className="relative w-64 h-64 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="currentColor"
                  strokeWidth="20"
                  fill="transparent"
                  className="text-muted"
                />
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="currentColor"
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 110}
                  strokeDashoffset={2 * Math.PI * 110 * (1 - safetyScore / 100)}
                  className="text-primary transition-all duration-1000 ease-in-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-6xl font-headline font-bold">{safetyScore}</span>
                <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">{t('safetyScore')}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-center gap-6 p-8 bg-primary text-primary-foreground border-none">
          <div className="space-y-2">
            <h3 className="text-2xl font-headline font-bold">Quick Protection</h3>
            <p className="opacity-90">Get instant help from our AI tools if you feel something is wrong.</p>
          </div>
          <div className="grid gap-3">
            <Link href="/scanner" className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex items-center gap-3 transition-all active:scale-95">
              <Search className="w-6 h-6" />
              <div className="text-left">
                <p className="font-bold">{t('linkScanner')}</p>
                <p className="text-xs opacity-80">Check SMS or URLs</p>
              </div>
            </Link>
            <Link href="/advisor" className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex items-center gap-3 transition-all active:scale-95">
              <MessageSquare className="w-6 h-6" />
              <div className="text-left">
                <p className="font-bold">{t('securityAdvisor')}</p>
                <p className="text-xs opacity-80">Get safety advice</p>
              </div>
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('recentLogs')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {loading ? (
                <div className="flex justify-center py-10">
                  <Clock className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              ) : logs && logs.length > 0 ? (
                logs.map((log: any) => (
                  <div key={log.id} className="flex gap-4 items-start">
                    <div className={cn(
                      "mt-1 p-2 rounded-lg bg-muted",
                      log.status === "Safe" ? "text-primary" : "text-destructive"
                    )}>
                      {log.status === "Safe" ? <ShieldCheck className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <p className="font-bold">{log.title}</p>
                        <span className="text-xs text-muted-foreground">
                          {log.timestamp ? formatDistanceToNow(new Date(log.timestamp), { addSuffix: true }) : ''}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{log.type}</p>
                      <span className={cn(
                        "text-xs font-bold uppercase",
                        log.status === "Safe" ? "text-primary" : "text-destructive"
                      )}>{log.status}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center py-10 text-muted-foreground">No recent logs found.</p>
              )}
            </div>
            <Link href="/vault">
              <Button variant="link" className="w-full mt-6 text-primary font-bold">{t('vault')}</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-accent/5">
          <CardHeader>
            <CardTitle className="font-headline">{t('dailyTips')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="aspect-video rounded-2xl overflow-hidden relative group">
                <img src="https://picsum.photos/seed/safety1/800/450" alt="Tip" className="w-full h-full object-cover" data-ai-hint="security advice" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">How to spot a fake Bank SMS</h4>
                    <p className="text-white/70 text-sm">3 simple signs to look for in every message.</p>
                  </div>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

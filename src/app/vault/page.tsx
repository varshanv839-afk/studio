
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, ShieldAlert, History, ArrowLeft, FileText, ExternalLink, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

const HISTORY_DATA = [
  { id: 1, type: "Link", title: "bit.ly/bank-security-update", date: "Oct 27, 2023, 10:42 AM", status: "Dangerous", risk: 85 },
  { id: 2, type: "SMS", title: "Claim your $500 prize from Amazon...", date: "Oct 26, 2023, 03:15 PM", status: "Suspicious", risk: 62 },
  { id: 3, type: "Transaction", title: "Sent $45.00 to Electric Co", date: "Oct 25, 2023, 09:10 AM", status: "Safe", risk: 5 },
  { id: 4, type: "Link", title: "docs.google.com/secure-login-form", date: "Oct 24, 2023, 11:30 AM", status: "Dangerous", risk: 92 },
  { id: 5, type: "Transaction", title: "Received $120.00 from Jane D.", date: "Oct 24, 2023, 08:05 AM", status: "Safe", risk: 2 },
];

export default function VaultPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-headline font-bold">Shield History Vault</h1>
            <p className="text-muted-foreground">Your complete security log history.</p>
          </div>
        </div>
        <Button variant="outline" className="rounded-xl border-2">Clear Vault</Button>
      </div>

      <div className="grid gap-4">
        {HISTORY_DATA.map((item) => (
          <Card key={item.id} className="group hover:border-primary/50 transition-all cursor-pointer">
            <CardContent className="p-0">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center p-6 gap-6">
                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                  item.status === "Safe" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                )}>
                  {item.status === "Safe" ? <ShieldCheck className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8" />}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2 py-0.5 bg-muted rounded">
                      {item.type}
                    </span>
                    <span className="text-xs text-muted-foreground">{item.date}</span>
                  </div>
                  <h3 className="text-xl font-bold truncate group-hover:text-primary transition-colors">{item.title}</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1.5">
                      <div className={cn("w-2 h-2 rounded-full", item.status === "Safe" ? "bg-primary" : "bg-destructive")} />
                      <span className={cn("text-sm font-bold", item.status === "Safe" ? "text-primary" : "text-destructive")}>
                        {item.status}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">Risk Score: {item.risk}/100</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  <Button variant="ghost" size="icon" className="rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 className="w-5 h-5 text-muted-foreground hover:text-destructive" />
                  </Button>
                  <Button variant="secondary" size="lg" className="rounded-xl font-bold hidden sm:flex">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 opacity-40">
           <History className="w-8 h-8" />
        </div>
        <p className="text-muted-foreground">Showing history from the last 30 days.</p>
      </div>
    </div>
  );
}

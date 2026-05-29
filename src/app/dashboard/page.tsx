
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ShieldCheck, ShieldAlert, TrendingUp, Search, MessageSquare, AlertTriangle, Lock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const safetyScore = 92;

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="space-y-2">
        <h1 className="text-4xl font-headline font-bold tracking-tight">Welcome back, Arthur</h1>
        <p className="text-muted-foreground text-lg">Your digital world is safe. We've scanned 12 threats in the last 24 hours.</p>
      </div>

      {/* Trust Gauge Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-primary/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
          <CardHeader>
            <CardTitle className="text-2xl font-headline flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-primary" />
              Trust Gauge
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
                <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Very Safe</span>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-12 w-full text-center">
              <div>
                <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Links Checked</p>
                <p className="text-2xl font-headline font-bold">142</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Risks Found</p>
                <p className="text-2xl font-headline font-bold text-destructive">3</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Protection</p>
                <p className="text-2xl font-headline font-bold">99.9%</p>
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
                <p className="font-bold">Scan a Link</p>
                <p className="text-xs opacity-80">Check SMS or URLs</p>
              </div>
            </Link>
            <Link href="/advisor" className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex items-center gap-3 transition-all active:scale-95">
              <MessageSquare className="w-6 h-6" />
              <div className="text-left">
                <p className="font-bold">Ask Security AI</p>
                <p className="text-xs opacity-80">Get safety advice</p>
              </div>
            </Link>
          </div>
        </Card>
      </div>

      {/* Recent Activity Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Recent Security Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { time: "2 mins ago", label: "Link Scanned", desc: "bit.ly/claim-prize...", result: "Dangerous", icon: ShieldAlert, color: "text-destructive" },
                { time: "1 hour ago", label: "Auto-scan", desc: "Incoming message from unknown", result: "Safe", icon: ShieldCheck, color: "text-primary" },
                { time: "Yesterday", label: "Transaction Check", desc: "Sent $50 to Mary", result: "Safe", icon: ShieldCheck, color: "text-primary" }
              ].map((log, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className={cn("mt-1 p-2 rounded-lg bg-muted", log.color)}>
                    <log.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-bold">{log.label}</p>
                      <span className="text-xs text-muted-foreground">{log.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{log.desc}</p>
                    <span className={cn("text-xs font-bold uppercase", log.color)}>{log.result}</span>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/vault">
              <Button variant="link" className="w-full mt-6 text-primary font-bold">View Full Vault</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-accent/5">
          <CardHeader>
            <CardTitle className="font-headline">Daily Safety Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="aspect-video rounded-2xl overflow-hidden relative group">
                <img src="https://picsum.photos/seed/safety1/800/450" alt="Tip" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">How to spot a fake Bank SMS</h4>
                    <p className="text-white/70 text-sm">3 simple signs to look for in every message.</p>
                  </div>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-2xl border border-border">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center mb-3">
                    <Lock className="w-4 h-4 text-primary" />
                  </div>
                  <h5 className="font-bold text-sm mb-1">OTP Safety</h5>
                  <p className="text-xs text-muted-foreground leading-tight">Never share your code over the phone.</p>
                </div>
                <div className="p-4 bg-muted rounded-2xl border border-border">
                  <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center mb-3">
                    <TrendingUp className="w-4 h-4 text-secondary" />
                  </div>
                  <h5 className="font-bold text-sm mb-1">Fake QR Codes</h5>
                  <p className="text-xs text-muted-foreground leading-tight">Don't scan codes in public emails.</p>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

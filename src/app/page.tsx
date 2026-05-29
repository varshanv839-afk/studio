import Link from "next/link";
import { Shield, Lock, Smartphone, Heart, ArrowRight, Zap, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Hero Section */}
      <header className="container mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Shield className="text-white w-6 h-6" />
          </div>
          <span className="font-headline font-bold text-2xl tracking-tight">GuardWise AI</span>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" className="text-foreground">Log In</Button>
          </Link>
          <Link href="/dashboard">
            <Button className="bg-primary hover:bg-primary/90">Get Protected</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center container mx-auto px-6 py-12 md:py-24">
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 bg-muted/50 px-4 py-1.5 rounded-full border border-border">
            <Lock className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Safe Banking Companion for Seniors</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight tracking-tighter">
            Digital Safety Made <span className="text-primary">Simple.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Protect your savings with AI that speaks your language. No jargon, just clear protection from scams, phishing, and fake payment requests.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button size="lg" className="h-16 px-10 text-xl font-bold rounded-2xl w-full sm:w-auto bg-primary hover:bg-primary/90">
                Enter Dashboard <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </Link>
            <Link href="/scanner" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="h-16 px-10 text-xl font-bold rounded-2xl w-full sm:w-auto border-2">
                Scan a Link Now
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-6xl w-full">
          {[
            {
              title: "Simple Language",
              description: "No technical jargon. We explain risks in plain English (or your preferred language).",
              icon: Heart,
              color: "text-red-400"
            },
            {
              title: "Real-time Scans",
              description: "Instantly check suspicious SMS messages or payment links before you click.",
              icon: Zap,
              color: "text-yellow-400"
            },
            {
              title: "Smart Monitoring",
              description: "AI that watches your transaction patterns and flags unusual movements automatically.",
              icon: Smartphone,
              color: "text-blue-400"
            }
          ].map((feature, i) => (
            <div key={i} className="bg-card p-8 rounded-3xl border border-border text-left group hover:border-primary/50 transition-all">
              <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className={cn("w-8 h-8", feature.color)} />
              </div>
              <h3 className="text-2xl font-headline font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-border mt-24">
        <div className="container mx-auto px-6 py-12 text-center text-muted-foreground">
          <p>© 2024 GuardWise AI. Helping you browse with confidence.</p>
        </div>
      </footer>
    </div>
  );
}

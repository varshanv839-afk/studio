
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, ShieldCheck, Lock, Smartphone, Search, HelpCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const categories = ["All", "Banking", "Phishing", "Devices", "Privacy"];

const tips = [
  {
    title: "How to spot a fake Bank SMS",
    category: "Phishing",
    readTime: "3 min read",
    image: "https://picsum.photos/seed/tip1/600/400",
    icon: Search
  },
  {
    title: "Never share your OTP over call",
    category: "Banking",
    readTime: "2 min read",
    image: "https://picsum.photos/seed/tip2/600/400",
    icon: Lock
  },
  {
    title: "Secure your Smartphone",
    category: "Devices",
    readTime: "5 min read",
    image: "https://picsum.photos/seed/tip3/600/400",
    icon: Smartphone
  },
  {
    title: "Identifying Safe Websites",
    category: "Phishing",
    readTime: "4 min read",
    image: "https://picsum.photos/seed/tip4/600/400",
    icon: ShieldCheck
  },
  {
    title: "What is 2-Factor Auth?",
    category: "Privacy",
    readTime: "3 min read",
    image: "https://picsum.photos/seed/tip5/600/400",
    icon: HelpCircle
  }
];

export default function TipsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-headline font-bold">Interactive Safety Tips</h1>
          <p className="text-muted-foreground text-lg">Visual guides to keep you one step ahead of scammers.</p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <Button key={cat} variant={cat === "All" ? "default" : "outline"} className="rounded-full px-6 h-10 font-bold shrink-0">
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tips.map((tip, i) => (
          <Card key={i} className="group overflow-hidden hover:border-primary/50 transition-all flex flex-col cursor-pointer">
            <div className="aspect-[16/10] relative overflow-hidden">
              <img 
                src={tip.image} 
                alt={tip.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                 <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="w-10 h-10 text-white" />
                 </div>
              </div>
              <Badge className="absolute top-4 left-4 bg-primary text-white border-none font-bold">
                {tip.category}
              </Badge>
            </div>
            <CardContent className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center text-primary">
                  <tip.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{tip.readTime}</span>
              </div>
              <h3 className="text-xl font-headline font-bold leading-tight group-hover:text-primary transition-colors">
                {tip.title}
              </h3>
              <Button variant="link" className="p-0 h-auto mt-auto pt-6 text-primary font-bold self-start flex items-center gap-2">
                Start Guide <PlayCircle className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-primary text-primary-foreground p-10 rounded-[2.5rem] border-none overflow-hidden relative">
         <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
         <div className="max-w-xl space-y-6 relative z-10">
            <h2 className="text-4xl font-headline font-bold leading-tight">Can't find what you're looking for?</h2>
            <p className="text-lg opacity-90">Our Safety Advisor is available 24/7 to answer your specific security questions in plain language.</p>
            <Link href="/advisor">
              <Button size="lg" variant="secondary" className="h-16 px-10 rounded-2xl text-xl font-bold bg-white text-primary hover:bg-white/90">
                Talk to AI Advisor
              </Button>
            </Link>
         </div>
      </Card>
    </div>
  );
}

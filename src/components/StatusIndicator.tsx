
"use client";

import { ShieldCheck } from "lucide-react";

export function StatusIndicator() {
  return (
    <div className="flex items-center gap-3 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 animate-pulse-soft">
      <div className="w-2 h-2 bg-primary rounded-full" />
      <ShieldCheck className="w-4 h-4 text-primary" />
      <span className="text-xs font-bold text-primary uppercase tracking-wider">Active Protection</span>
    </div>
  );
}

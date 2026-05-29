
"use client";

import { useState } from "react";
import { scanLinkFraudAnalysis, ScanLinkFraudAnalysisOutput } from "@/ai/flows/scan-link-fraud-analysis";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldAlert, ShieldCheck, Search, Loader2, AlertCircle, CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useFirestore } from "@/firebase";
import { collection, addDoc } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export default function ScannerPage() {
  const { language } = useLanguage();
  const db = useFirestore();
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ScanLinkFraudAnalysisOutput | null>(null);

  async function handleScan() {
    if (!content.trim() || !db) return;
    setIsLoading(true);
    setResult(null);
    try {
      const output = await scanLinkFraudAnalysis({ 
        content,
        languagePreference: language
      });
      setResult(output);

      // Save to logs in Firestore
      const logData = {
        title: content.substring(0, 30) + (content.length > 30 ? "..." : ""),
        type: "Link",
        timestamp: new Date().toISOString(),
        status: output.isSuspicious ? "Dangerous" : "Safe",
        risk: output.isSuspicious ? 85 : 5,
        details: output.reasoning
      };

      addDoc(collection(db, 'logs'), logData).catch(async (e) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: 'logs',
          operation: 'create',
          requestResourceData: logData
        }));
      });

    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-4 mb-2">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-headline font-bold">Link & SMS Scanner</h1>
          <p className="text-muted-foreground">Analyzing in {language}. Paste any suspicious message below.</p>
        </div>
      </div>

      <Card className="border-2 border-primary/20">
        <CardContent className="pt-6 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Suspicious Content</label>
            <Textarea
              placeholder="Example: Your bank account is locked! Click here to login: bit.ly/fake-bank-login"
              className="min-h-[150px] text-lg rounded-2xl p-6 bg-muted/30 focus:bg-muted/50 transition-all border-none ring-1 ring-border"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <Button 
            className="w-full h-16 text-xl font-bold rounded-2xl bg-primary hover:bg-primary/90"
            onClick={handleScan}
            disabled={isLoading || !content.trim()}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 w-6 h-6 animate-spin" />
                Analyzing Security...
              </>
            ) : (
              <>
                <Search className="mr-2 w-6 h-6" />
                Scan Now
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className={cn(
          "border-2 animate-in fade-in slide-in-from-bottom-4 duration-500",
          result.isSuspicious ? "border-destructive/30 bg-destructive/5" : "border-primary/30 bg-primary/5"
        )}>
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            {result.isSuspicious ? (
              <div className="w-12 h-12 rounded-full bg-destructive flex items-center justify-center text-white shrink-0">
                <AlertCircle className="w-8 h-8" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
                <CheckCircle2 className="w-8 h-8" />
              </div>
            )}
            <div>
              <CardTitle className="text-2xl font-headline">
                {result.isSuspicious ? "Warning: High Risk Detected" : "Looks Safe to Open"}
              </CardTitle>
              <CardDescription className="text-foreground/80">
                Analysis complete by GuardWise AI
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <h4 className="font-bold text-lg">Why?</h4>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {result.reasoning}
              </p>
            </div>
            <div className="bg-background/50 p-6 rounded-2xl border border-border">
              <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                What to do next:
              </h4>
              <p className="text-foreground leading-relaxed">
                {result.actionableAdvice}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

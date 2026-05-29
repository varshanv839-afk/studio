
"use client";

import { useState } from "react";
import { explainTransactionRisk, TransactionRiskExplanationOutput } from "@/ai/flows/transaction-risk-explanation";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, AlertTriangle, ArrowLeft, Loader2, DollarSign, User, MapPin } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useFirestore } from "@/firebase";
import { collection, addDoc } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export default function TransactionsPage() {
  const { language } = useLanguage();
  const db = useFirestore();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<TransactionRiskExplanationOutput | null>(null);
  
  const [formData, setFormData] = useState({
    amount: "500",
    recipient: "Gifts World Inc",
    location: "Global Online",
    userTypicalBehavior: "User usually spends small amounts ($10-$50) on groceries and utilities. No history of large online gift purchases."
  });

  async function handleCheck() {
    if (!db) return;
    setIsLoading(true);
    setResult(null);
    try {
      const output = await explainTransactionRisk({
        amount: parseFloat(formData.amount),
        currency: "USD",
        recipient: formData.recipient,
        location: formData.location,
        time: new Date().toISOString(),
        userTypicalBehavior: formData.userTypicalBehavior,
        languagePreference: language
      });
      setResult(output);

      // Save to logs
      const logData = {
        title: `Payment to ${formData.recipient}`,
        type: "Transaction",
        timestamp: new Date().toISOString(),
        status: output.isRisky ? "Suspicious" : "Safe",
        risk: output.riskScore ?? (output.isRisky ? 60 : 5),
        details: output.explanation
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
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-headline font-bold">Transaction Watcher</h1>
          <p className="text-muted-foreground text-lg">AI monitoring for unusual payment patterns in {language}.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline">Verify New Payment</CardTitle>
            <CardDescription>Enter details of a payment you are about to make.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="grid gap-2">
                <label className="text-sm font-bold uppercase text-muted-foreground">Recipient Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input 
                    className="pl-12 h-14 rounded-xl"
                    value={formData.recipient}
                    onChange={(e) => setFormData({...formData, recipient: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <label className="text-sm font-bold uppercase text-muted-foreground">Amount (USD)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                      type="number"
                      className="pl-12 h-14 rounded-xl"
                      value={formData.amount}
                      onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-bold uppercase text-muted-foreground">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                      className="pl-12 h-14 rounded-xl"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-bold uppercase text-muted-foreground">Your History Context (Simulated)</label>
                <textarea 
                  className="w-full min-h-[100px] bg-muted/50 p-4 rounded-xl text-sm border-none ring-1 ring-border"
                  value={formData.userTypicalBehavior}
                  onChange={(e) => setFormData({...formData, userTypicalBehavior: e.target.value})}
                />
              </div>
            </div>
            <Button 
              className="w-full h-16 text-xl font-bold rounded-2xl bg-primary hover:bg-primary/90"
              onClick={handleCheck}
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="animate-spin mr-2 w-6 h-6" /> : "Analyze Patterns"}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {!result && !isLoading && (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-border rounded-3xl opacity-50">
              <ShieldCheck className="w-16 h-16 mb-4 text-muted-foreground" />
              <p className="text-lg font-medium">Results will appear here after analysis.</p>
            </div>
          )}

          {isLoading && (
             <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-primary/20 bg-primary/5 rounded-3xl">
                <Loader2 className="w-16 h-16 mb-4 text-primary animate-spin" />
                <h3 className="text-2xl font-headline font-bold mb-2">Analyzing Patterns</h3>
                <p className="text-muted-foreground">Cross-referencing with typical user behavior...</p>
             </div>
          )}

          {result && (
            <Card className={cn(
              "border-2",
              result.isRisky ? "border-destructive/30 bg-destructive/5" : "border-primary/30 bg-primary/5"
            )}>
              <CardHeader>
                <div className="flex justify-between items-center mb-2">
                  <div className={cn(
                    "px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest",
                    result.isRisky ? "bg-destructive text-white" : "bg-primary text-white"
                  )}>
                    Risk Score: {result.riskScore ?? "N/A"}
                  </div>
                  {result.isRisky ? <AlertTriangle className="text-destructive w-8 h-8" /> : <ShieldCheck className="text-primary w-8 h-8" />}
                </div>
                <h3 className="text-3xl font-headline font-bold">
                  {result.isRisky ? "Suspicious Activity" : "Secure Pattern"}
                </h3>
                <p className="text-lg text-foreground/80 mt-2">
                  {result.explanation}
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-background/50 p-6 rounded-2xl border border-border">
                  <h4 className="font-bold text-lg mb-4">Safety Checklist:</h4>
                  <ul className="space-y-4">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-xs font-bold">{i+1}</span>
                        </div>
                        <span className="text-base text-foreground leading-snug">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

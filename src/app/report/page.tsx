
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertTriangle, Phone, ShieldAlert, MessageCircle, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function ReportPage() {
  const [reported, setReported] = useState(false);
  const { toast } = useToast();

  const handlePanicReport = () => {
    setReported(true);
    toast({
      title: "Emergency Alert Sent",
      description: "We've notified your bank and emergency contacts.",
      variant: "destructive",
    });
  };

  if (reported) {
    return (
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mb-8 shadow-xl shadow-primary/30">
          <CheckCircle2 className="w-14 h-14 text-white" />
        </div>
        <h1 className="text-4xl font-headline font-bold mb-4">You're Protected</h1>
        <p className="text-xl text-muted-foreground max-w-lg mb-10">
          We've sent an immediate alert to your bank's fraud department and your family. Stay safe, and don't answer any suspicious calls for the next hour.
        </p>
        <div className="grid gap-4 w-full">
           <Link href="/dashboard" className="w-full">
            <Button size="lg" className="w-full h-16 rounded-2xl text-xl font-bold bg-primary">Back to Dashboard</Button>
          </Link>
          <Button variant="outline" size="lg" className="w-full h-16 rounded-2xl text-xl font-bold border-2">Talk to an Agent</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-headline font-bold">Emergency Reporter</h1>
          <p className="text-muted-foreground text-lg">One-tap interface to block scams and alert help.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-destructive/30 bg-destructive/5 overflow-hidden">
          <CardHeader className="text-center py-10">
            <div className="w-20 h-20 bg-destructive rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-destructive/40 animate-pulse">
              <ShieldAlert className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-3xl font-headline text-destructive">EMERGENCY STOP</CardTitle>
            <CardDescription className="text-lg">Tap if you just clicked a bad link or shared an OTP.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <Button 
              onClick={handlePanicReport}
              variant="destructive" 
              className="w-full h-24 text-2xl font-bold rounded-3xl shadow-lg active:scale-95 transition-transform"
            >
              REPORT SCAM NOW
            </Button>
            <p className="text-center text-sm text-muted-foreground mt-4">
              This will instantly notify your bank and emergency contacts.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                Emergency Contacts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-2xl border border-border">
                <div>
                  <p className="font-bold text-lg">National Fraud Hotline</p>
                  <p className="text-sm text-muted-foreground">Available 24/7</p>
                </div>
                <Button variant="secondary" size="icon" className="rounded-xl h-12 w-12">
                  <Phone className="w-6 h-6" />
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted rounded-2xl border border-border">
                <div>
                  <p className="font-bold text-lg">Your Bank Help</p>
                  <p className="text-sm text-muted-foreground">Block Cards Instantly</p>
                </div>
                <Button variant="secondary" size="icon" className="rounded-xl h-12 w-12">
                  <Phone className="w-6 h-6" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-primary" />
                Secure WhatsApp Report
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Send a direct message with screenshots to your regional cyber-crime cell.</p>
              <Button className="w-full h-14 rounded-2xl font-bold bg-[#25D366] hover:bg-[#20ba5a] text-white">
                Chat on WhatsApp
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

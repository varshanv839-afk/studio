
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, ShieldAlert, History, ArrowLeft, Trash2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { format } from "date-fns";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export default function VaultPage() {
  const db = useFirestore();
  const logsQuery = db ? query(collection(db, 'logs'), orderBy('timestamp', 'desc')) : null;
  const { data: logs, loading } = useCollection(logsQuery);

  const handleDelete = (id: string) => {
    if (!db) return;
    const docRef = doc(db, 'logs', id);
    deleteDoc(docRef).catch(async (e) => {
      const permissionError = new FirestorePermissionError({
        path: docRef.path,
        operation: 'delete',
      });
      errorEmitter.emit('permission-error', permissionError);
    });
  };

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
      </div>

      <div className="grid gap-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <Clock className="w-10 h-10 animate-spin text-muted-foreground" />
          </div>
        ) : logs && logs.length > 0 ? (
          logs.map((item: any) => (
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
                      <span className="text-xs text-muted-foreground">
                        {item.timestamp ? format(new Date(item.timestamp), "MMM dd, yyyy, hh:mm a") : ''}
                      </span>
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
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                    >
                      <Trash2 className="w-5 h-5 text-muted-foreground hover:text-destructive" />
                    </Button>
                    <Button variant="secondary" size="lg" className="rounded-xl font-bold hidden sm:flex">
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-border rounded-3xl">
            <History className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-30" />
            <p className="text-muted-foreground">No history items found in your vault.</p>
          </div>
        )}
      </div>

      <div className="text-center py-12">
        <p className="text-muted-foreground">Showing history from the last 30 days.</p>
      </div>
    </div>
  );
}

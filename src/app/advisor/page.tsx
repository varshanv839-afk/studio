
"use client";

import { useState, useRef, useEffect } from "react";
import { safetySenseAdvisor } from "@/ai/flows/safety-sense-advisor-flow";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Bot, User, Loader2, ArrowLeft, Send } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useFirestore, useCollection } from "@/firebase";
import { collection, addDoc, query, orderBy, limit } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export default function AdvisorPage() {
  const { language } = useLanguage();
  const db = useFirestore();
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const messagesQuery = db ? query(collection(db, 'advisor_messages'), orderBy('timestamp', 'asc'), limit(50)) : null;
  const { data: messages } = useCollection(messagesQuery);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  async function handleSend() {
    if (!input.trim() || isTyping || !db) return;
    
    const userMsg = input;
    setInput("");

    // Optimistically save user message to Firestore
    const userMsgData = { 
      role: "user" as const, 
      text: userMsg, 
      timestamp: new Date().toISOString() 
    };
    
    addDoc(collection(db, 'advisor_messages'), userMsgData).catch(async (e) => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: 'advisor_messages',
        operation: 'create',
        requestResourceData: userMsgData
      }));
    });

    setIsTyping(true);

    try {
      const response = await safetySenseAdvisor({ 
        question: userMsg, 
        languagePreference: language 
      });

      const botMsgData = { 
        role: "bot" as const, 
        text: response.advice, 
        timestamp: new Date().toISOString() 
      };
      
      addDoc(collection(db, 'advisor_messages'), botMsgData).catch(async (e) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: 'advisor_messages',
          operation: 'create',
          requestResourceData: botMsgData
        }));
      });
    } catch (error) {
      const errorMsgData = { 
        role: "bot" as const, 
        text: "I'm sorry, I'm having a little trouble connecting. Please try again in a moment.", 
        timestamp: new Date().toISOString() 
      };
      addDoc(collection(db, 'advisor_messages'), errorMsgData);
    } finally {
      setIsTyping(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-160px)]">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-headline font-bold">Safety Advisor</h1>
            <p className="text-muted-foreground">Expert advice in {language}.</p>
          </div>
        </div>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden bg-card/30 border-border">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages?.map((msg: any, i: number) => (
            <div 
              key={msg.id || i} 
              className={cn(
                "flex gap-4 max-w-[85%]",
                msg.role === "user" ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                msg.role === "bot" ? "bg-primary text-white" : "bg-muted text-foreground"
              )}>
                {msg.role === "bot" ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
              </div>
              <div className={cn(
                "p-4 md:p-5 rounded-3xl leading-relaxed text-lg shadow-sm",
                msg.role === "bot" 
                  ? "bg-muted text-foreground border border-border rounded-tl-none" 
                  : "bg-primary text-white rounded-tr-none"
              )}>
                {msg.text}
              </div>
            </div>
          ))}
          {(!messages || messages.length === 0) && !isTyping && (
             <div className="flex gap-4 max-w-[85%]">
                <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="bg-muted p-5 rounded-3xl rounded-tl-none border border-border">
                  Hello! I'm your GuardWise Safety Advisor. Ask me anything about online safety, banking security, or how to avoid scams.
                </div>
             </div>
          )}
          {isTyping && (
            <div className="flex gap-4 max-w-[85%]">
              <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0">
                <Bot className="w-6 h-6" />
              </div>
              <div className="bg-muted p-5 rounded-3xl rounded-tl-none flex items-center gap-2 border border-border">
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                <span className="text-sm font-bold italic opacity-60">Thinking...</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-border bg-card/80 backdrop-blur-sm">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-3"
          >
            <Input 
              placeholder={`Ask in ${language} (e.g., 'Is it safe to share my OTP?')`}
              className="h-16 rounded-2xl text-lg px-6 bg-muted border-none ring-1 ring-border focus-visible:ring-primary focus-visible:ring-2"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button 
              type="submit" 
              className="w-16 h-16 rounded-2xl shrink-0 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
              disabled={!input.trim() || isTyping}
            >
              <Send className="w-6 h-6" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}

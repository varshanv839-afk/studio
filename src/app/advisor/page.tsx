"use client";

import { useState, useRef, useEffect } from "react";
import { safetySenseAdvisor } from "@/ai/flows/safety-sense-advisor-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Bot, User, Loader2, ArrowLeft, Globe, Send } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "bot";
  text: string;
};

export default function AdvisorPage() {
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("English");
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hello! I'm your GuardWise Safety Advisor. Ask me anything about online safety, banking security, or how to avoid scams. I speak multiple languages too!" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  async function handleSend() {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setIsTyping(true);

    try {
      const response = await safetySenseAdvisor({ 
        question: userMsg, 
        languagePreference: language 
      });
      setMessages(prev => [...prev, { role: "bot", text: response.advice }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "bot", text: "I'm sorry, I'm having a little trouble connecting. Please try again in a moment." }]);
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
            <p className="text-muted-foreground">Expert advice in simple words.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full border border-border">
          <Globe className="w-4 h-4 text-primary" />
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-transparent border-none text-sm font-bold focus:ring-0 outline-none cursor-pointer"
          >
            <option value="English">English</option>
            <option value="Kannada">Kannada</option>
            <option value="Hindi">Hindi</option>
            <option value="Spanish">Spanish</option>
            <option value="Bengali">Bengali</option>
            <option value="Tamil">Tamil</option>
            <option value="Telugu">Telugu</option>
          </select>
        </div>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden bg-card/30 border-border">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages.map((msg, i) => (
            <div 
              key={i} 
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
              placeholder="Ask a safety question (e.g., 'Is it safe to share my OTP?')"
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

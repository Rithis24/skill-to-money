"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ChatMessage } from "@/components/chat-message";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { skillMonetizationPathfinder } from "@/ai/flows/skill-monetization-pathfinder";
import { analyzeHighValueSkillGap } from "@/ai/flows/high-value-skill-gap-analyzer-flow";
import { analyzeJobOpportunities } from "@/ai/flows/job-opportunity-analyzer-flow";

export default function ChatPage() {
  const searchParams = useSearchParams();
  const initialSkill = searchParams.get("initialSkill") || "";
  const router = useRouter();

  const [messages, setMessages] = useState<{ role: "user" | "bot"; content: string; isStreaming?: boolean }[]>([]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [userData, setUserData] = useState<{ skills: string[] }>({
    skills: [initialSkill],
  });
  const [isProcessing, setIsProcessing] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialSkill && messages.length === 0) {
      setMessages([
        { role: "user", content: initialSkill },
        { 
          role: "bot", 
          content: `Excellent! "${initialSkill}" is a great foundation. I'm your Monetization Consultant. To build your strategy, I need to know a bit more. \n\nWhat are 2-3 other hard skills you have? (e.g. coding, marketing, data analysis)`,
          isStreaming: true
        }
      ]);
      setStep(1);
    }
  }, [initialSkill, messages.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const currentInput = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: currentInput }]);

    if (step === 1) {
      setUserData(prev => ({ ...prev, skills: [...prev.skills, ...currentInput.split(',').map(s => s.trim())] }));
      setMessages(prev => [...prev, { 
        role: "bot", 
        content: "Understood. Now, let's talk about 'Soft Skills'. Are you good at teaching others, persuasion, organizing complex projects, or perhaps public speaking?",
        isStreaming: true
      }]);
      setStep(2);
    } else if (step === 2) {
      setUserData(prev => ({ ...prev, skills: [...prev.skills, ...currentInput.split(',').map(s => s.trim())] }));
      setMessages(prev => [...prev, { 
        role: "bot", 
        content: "Perfect. Final question: If you could work on anything, would you prefer a solo freelance approach, building a product (SaaS), or high-ticket consulting?",
        isStreaming: true
      }]);
      setStep(3);
    } else if (step === 3) {
      setIsProcessing(true);
      setMessages(prev => [...prev, { 
        role: "bot", 
        content: "Analyzing your profile against global market trends... Generating your Profit Path, Gap Analysis, and Market Opportunities. This will just take a moment.",
        isStreaming: true
      }]);
      
      try {
        const allSkills = userData.skills;
        
        // Execute flows in parallel
        const [monetizationResults, gapAnalysisResults, jobOpportunities] = await Promise.all([
          skillMonetizationPathfinder({ userSkills: allSkills }),
          analyzeHighValueSkillGap({ existingSkills: allSkills }),
          analyzeJobOpportunities({ skills: allSkills })
        ]);

        // Save to local storage for the dashboard
        const dashboardData = {
          profitPaths: monetizationResults.monetizationStrategies,
          gapAnalysis: gapAnalysisResults,
          jobOpportunities: jobOpportunities.opportunities,
          skills: allSkills,
          consultationHistory: messages.map(m => `${m.role}: ${m.content}`).join('\n')
        };
        
        localStorage.setItem('skillScout_result', JSON.stringify(dashboardData));
        
        // Final transition
        setMessages(prev => [...prev, { 
          role: "bot", 
          content: "Your Success Plan is ready! Redirecting you to your personal dashboard...",
          isStreaming: true
        }]);

        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);

      } catch (error) {
        console.error("Error processing strategy:", error);
        setMessages(prev => [...prev, { 
          role: "bot", 
          content: "I encountered an error while analyzing. Let me try again to synthesize your data.",
          isStreaming: true
        }]);
        setIsProcessing(false);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col h-screen max-w-4xl mx-auto w-full border-x border-border/50 bg-card/20 backdrop-blur-xl relative">
      <header className="flex items-center justify-between p-4 border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-20">
        <Link href="/" className="p-2 hover:bg-muted rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="font-bold tracking-tight text-primary">SkillScout AI</span>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Monetization Agent</span>
        </div>
        <div className="w-9" /> {/* Spacer */}
      </header>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 chat-scroll"
      >
        <div className="space-y-4">
          {messages.map((msg, i) => (
            <ChatMessage key={i} role={msg.role} content={msg.content} isStreaming={msg.isStreaming} />
          ))}
          {isProcessing && (
            <div className="flex items-center gap-2 text-muted-foreground animate-pulse text-sm px-12">
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing market mapping...
            </div>
          )}
        </div>
      </div>

      <div className="p-4 md:p-8 bg-gradient-to-t from-background to-transparent">
        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isProcessing ? "Generating results..." : "Type your answer..."}
            disabled={isProcessing}
            className="h-14 pl-6 pr-14 bg-muted border-border focus:ring-primary focus:border-primary rounded-2xl shadow-lg transition-all"
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={!input.trim() || isProcessing}
            className="absolute right-2 top-2 h-10 w-10 rounded-xl bg-primary hover:bg-primary/90 transition-transform active:scale-95"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
        <p className="text-center text-[10px] text-muted-foreground mt-4 uppercase tracking-tighter opacity-50">
          Professional advice generated by proprietary AI models
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function LandingPage() {
  const [skill, setSkill] = useState("");
  const router = useRouter();

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (skill.trim()) {
      router.push(`/chat?initialSkill=${encodeURIComponent(skill)}`);
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="w-full max-w-2xl text-center space-y-8 z-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wider uppercase animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="w-3 h-3" />
            Empowering the Future of Work
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight text-foreground animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            SkillScout <span className="text-accent">AI</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto animate-in fade-in slide-in-from-bottom-12 duration-700 delay-200">
            Turn your expertise into a high-performance business. Get your personalized monetization roadmap in minutes.
          </p>
        </div>

        <form 
          onSubmit={handleStart}
          className="relative group animate-in fade-in slide-in-from-bottom-16 duration-700 delay-300"
        >
          <div className="relative flex items-center">
            <Input
              type="text"
              placeholder="What is one thing you are good at?"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              className="h-16 pl-6 pr-16 bg-card/50 border-border group-hover:border-primary/50 focus:border-primary transition-all text-lg rounded-full"
              autoFocus
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 h-12 w-12 rounded-full bg-primary hover:bg-primary/90 transition-transform active:scale-95"
              disabled={!skill.trim()}
            >
              <ArrowRight className="w-5 h-5 text-primary-foreground" />
            </Button>
          </div>
        </form>

        <div className="flex justify-center gap-8 pt-8 animate-in fade-in delay-500 duration-1000">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">30s</p>
            <p className="text-xs text-muted-foreground uppercase">Skill Audit</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">3</p>
            <p className="text-xs text-muted-foreground uppercase">Profit Paths</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">2X</p>
            <p className="text-xs text-muted-foreground uppercase">Income Potential</p>
          </div>
        </div>
      </div>
      
      <footer className="absolute bottom-8 text-xs text-muted-foreground tracking-widest uppercase opacity-50">
        Professional Financial Guidance • Powered by SkillScout AI
      </footer>
    </main>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Target, 
  Map, 
  Zap, 
  CheckCircle2, 
  Briefcase,
  Building2
} from "lucide-react";
import Link from "next/link";

interface Strategy {
  title: string;
  description: string;
}

interface JobOpportunity {
  role: string;
  companyType: string;
  estimatedSalary: string;
  matchReason: string;
}

interface Data {
  profitPaths: Strategy[];
  gapAnalysis: {
    highValueSkill: string;
    earningPotentialImpact: string;
    learningRoadmap: string[];
  };
  jobOpportunities: JobOpportunity[];
  skills: string[];
}

export default function DashboardPage() {
  const [data, setData] = useState<Data | null>(null);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('skillScout_result');
    if (!saved) {
      router.push('/');
      return;
    }
    try {
      const parsed = JSON.parse(saved);
      // Ensure all arrays exist to prevent runtime mapping errors on legacy data
      const safeData: Data = {
        ...parsed,
        profitPaths: parsed.profitPaths || [],
        jobOpportunities: parsed.jobOpportunities || [],
        skills: parsed.skills || [],
        gapAnalysis: parsed.gapAnalysis ? {
          ...parsed.gapAnalysis,
          learningRoadmap: parsed.gapAnalysis.learningRoadmap || []
        } : undefined
      };
      setData(safeData);
    } catch (e) {
      console.error("Failed to parse saved data", e);
      router.push('/');
    }
  }, [router]);

  if (!data) return null;

  const profitPaths = data.profitPaths || [];
  const jobOpportunities = data.jobOpportunities || [];
  const skills = data.skills || [];

  return (
    <main className="min-h-screen bg-background p-4 md:p-12 lg:p-16 flex flex-col items-center">
      <div className="w-full max-w-6xl space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <Badge variant="outline" className="border-accent text-accent px-3 py-1">Success Plan Ready</Badge>
            <h1 className="text-4xl md:text-6xl font-headline font-bold">Your Monetization <span className="text-primary">Success Card</span></h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Based on your unique skill set: <span className="text-foreground font-medium">{skills.join(', ') || 'Your Expertise'}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area - Profit Paths & Job Opportunities */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Profit Paths Section */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">The Profit Path</h2>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {profitPaths.map((path, i) => (
                  <Card key={i} className="bg-card/50 border-border/50 hover:border-primary/50 transition-all group overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <div className="space-y-1">
                        <CardDescription className="text-accent text-[10px] font-bold uppercase tracking-widest">Strategy 0{i+1}</CardDescription>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">{path.title}</CardTitle>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        <Zap className="w-4 h-4 text-accent" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{path.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Job Opportunities Section */}
            {jobOpportunities.length > 0 && (
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                    <Briefcase className="w-5 h-5 text-accent" />
                  </div>
                  <h2 className="text-2xl font-bold">Market Opportunities</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {jobOpportunities.map((job, i) => (
                    <Card key={i} className="bg-card/30 border-border/40 hover:bg-card/50 transition-colors">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg text-foreground flex items-center justify-between">
                          {job.role}
                          <Badge variant="secondary" className="text-[10px]">{job.estimatedSalary}</Badge>
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1.5">
                          <Building2 className="w-3 h-3" /> {job.companyType}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-3">{job.matchReason}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar - Gap Analysis */}
          <div className="space-y-8">
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                  <Target className="w-5 h-5 text-accent" />
                </div>
                <h2 className="text-2xl font-bold">Gap Analysis</h2>
              </div>

              {data.gapAnalysis && (
                <Card className="bg-gradient-to-br from-card to-background border-accent/30 relative overflow-hidden">
                  <div className="absolute -right-8 -top-8 w-32 h-32 bg-accent/10 blur-[50px] rounded-full" />
                  <CardHeader>
                    <CardDescription className="uppercase tracking-widest text-[10px] font-bold">Missing High-Value Skill</CardDescription>
                    <CardTitle className="text-2xl text-accent">{data.gapAnalysis.highValueSkill}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-4 rounded-xl bg-accent/5 border border-accent/10">
                      <p className="text-sm italic text-accent/80">"{data.gapAnalysis.earningPotentialImpact}"</p>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="text-sm font-bold flex items-center gap-2">
                        <Map className="w-4 h-4 text-muted-foreground" />
                        Learning Roadmap
                      </h4>
                      <div className="space-y-3">
                        {(data.gapAnalysis.learningRoadmap || []).map((step, i) => (
                          <div key={i} className="flex gap-3">
                            <div className="h-6 w-6 rounded-full bg-muted flex-shrink-0 flex items-center justify-center text-[10px] font-bold border border-border">
                              {i + 1}
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Quick Wins Card */}
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    Quick Wins
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">• Update LinkedIn with "{skills[0] || 'your core expertise'}" focus</li>
                    <li className="flex items-start gap-2">• Reach out to 5 target clients/prospects</li>
                    <li className="flex items-start gap-2">• Draft 1 content piece about your expertise</li>
                  </ul>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>

        <footer className="pt-12 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold font-headline">SkillScout <span className="text-accent">AI</span></span>
            <div className="h-4 w-px bg-border" />
            <p className="text-xs text-muted-foreground uppercase tracking-widest">© 2024 Monetization Engine</p>
          </div>
          <Link href="/">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Restart Analysis</Button>
          </Link>
        </footer>
      </div>
    </main>
  );
}
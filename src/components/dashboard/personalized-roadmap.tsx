'use client';

import { useState, useEffect } from 'react';
import { generatePersonalizedRoadmap, type GeneratePersonalizedRoadmapOutput } from '@/ai/flows/generate-personalized-roadmap';
import { Accordion } from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';
import { PersonalizedRoadmapItem } from './personalized-roadmap-item';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

function RoadmapSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-6 w-5/6" />
      <div className="space-y-4 pt-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-start gap-4 rounded-lg bg-card p-4 shadow-sm">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-5 w-1/3" />
            </div>
            <Skeleton className="h-5 w-5" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PersonalizedRoadmap() {
  const [roadmapData, setRoadmapData] = useState<GeneratePersonalizedRoadmapOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getRoadmap() {
      try {
        setLoading(true);
        setError(null);
        // In a real app, this data would come from the user's profile
        const input = {
          currentWealthUpScore: 62,
          monthlyIncome: 8000,
          monthlyExpenses: 4000,
          totalSavings: 20000,
          totalInvestments: 50000,
          riskProfile: 'moderate' as const,
          financialGoals: ['buy a house in 5 years', 'retire by 55'],
        };
        const data = await generatePersonalizedRoadmap(input);
        
        // Add specific items if they don't exist for demo purposes
        const requiredTitles = ["Build an emergency fund", "Take a life & health insurance", "Invest your savings"];
        requiredTitles.forEach(title => {
          if (!data.roadmap.some(step => step.title === title)) {
            data.roadmap.push({
              title: title,
              description: `A generated step for ${title}.`,
              category: title === "Build an emergency fund" ? "Savings" : title === "Take a life & health insurance" ? "Insurance" : "Investments",
              priority: 'high',
            });
          }
        });

        setRoadmapData(data);
      } catch (err) {
        console.error("Failed to generate roadmap:", err);
        setError("Could not load your personalized roadmap. Please try again later.");
      } finally {
        setLoading(false);
      }
    }
    getRoadmap();
  }, []);

  if (loading) {
    return <RoadmapSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <Terminal className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!roadmapData) {
    return null;
  }
  
  // Ensure the three specific items from the Figma design are shown first
  const sortedRoadmap = [...roadmapData.roadmap].sort((a, b) => {
    const requiredTitles = ["Build an emergency fund", "Take a life & health insurance", "Invest your savings"];
    const aIndex = requiredTitles.indexOf(a.title);
    const bIndex = requiredTitles.indexOf(b.title);
    if (aIndex > -1 && bIndex > -1) return aIndex - bIndex;
    if (aIndex > -1) return -1;
    if (bIndex > -1) return 1;
    return 0;
  });

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Your personalized roadmap</h2>
      <p className="text-muted-foreground">{roadmapData.summary}</p>
      <Accordion type="single" collapsible className="w-full space-y-4 border-none">
        {sortedRoadmap.map((step, index) => (
          <PersonalizedRoadmapItem key={index} step={step} value={`item-${index}`} />
        ))}
      </Accordion>
    </div>
  );
}

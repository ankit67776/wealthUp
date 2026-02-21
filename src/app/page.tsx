'use client';
import { AppHeader } from '@/components/layout/app-header';
import { WealthScore } from '@/components/dashboard/wealth-score';
import { FinancialIndependence } from '@/components/dashboard/financial-independence';
import { ScoreBreakdown } from '@/components/dashboard/score-breakdown';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { PersonalizedRoadmap } from '@/components/dashboard/personalized-roadmap';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background antialiased">
      <AppHeader />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
          <div>
            <h1 className="text-[28px] font-normal text-foreground">
              Good Morning, <span className="font-bold">Ankit!</span>
            </h1>
            <p className="text-[22px] text-foreground mt-2">
              At 28, your income is strong, but your wealth efficiency is lagging.
            </p>
          </div>
          <Badge variant="outline" className="bg-[#E2FFE2] text-[#098309] border-transparent rounded-full text-lg font-normal leading-none py-3 pl-4 pr-5 shadow-sm whitespace-nowrap gap-2">
            <CheckCircle2 className="h-6 w-6" />
            Verified Analysis
          </Badge>
        </div>

        <Card className="rounded-[20px] p-6 shadow-[0px_0px_15px_0px_rgba(74,144,226,0.5)]">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-center">
              <div className="lg:col-span-1 flex justify-center">
                <WealthScore />
              </div>
              <div className="lg:col-span-2">
                 <div className="grid md:grid-cols-2 gap-8">
                    <FinancialIndependence />
                    <ScoreBreakdown />
                 </div>
              </div>
           </div>
        </Card>

        <div className="mt-8">
          <PersonalizedRoadmap />
        </div>
      </main>
    </div>
  );
}

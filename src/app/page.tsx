'use client';
import { AppHeader } from '@/components/layout/app-header';
import { WealthScore } from '@/components/dashboard/wealth-score';
import { FinancialIndependence } from '@/components/dashboard/financial-independence';
import { ScoreBreakdown } from '@/components/dashboard/score-breakdown';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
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
          <Badge className="bg-accent text-accent-foreground text-[18px] font-normal rounded-md py-1.5 px-3 whitespace-nowrap">
            <CheckCircle2 className="h-5 w-5 mr-2" />
            Verified Analysis
          </Badge>
        </div>

        <Card className="shadow-lg">
            <div className="p-6">
              <WealthScore />
            </div>
            <Separator />
            <CardContent className="p-6">
               <div className="grid md:grid-cols-2 gap-8">
                  <FinancialIndependence />
                  <ScoreBreakdown />
               </div>
            </CardContent>
        </Card>

        <div className="mt-8">
          <PersonalizedRoadmap />
        </div>
      </main>
    </div>
  );
}

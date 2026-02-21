'use client';
import { AppHeader } from '@/components/layout/app-header';
import { WealthScore } from '@/components/dashboard/wealth-score';
import { FinancialIndependence } from '@/components/dashboard/financial-independence';
import { ScoreBreakdown } from '@/components/dashboard/score-breakdown';
import { PersonalizedRoadmap } from '@/components/dashboard/personalized-roadmap';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Good Morning, Ankit!</h1>
            <p className="text-muted-foreground">Here's your wealth summary.</p>
          </div>
          <Badge variant="outline" className="bg-[#E6F5F3] border-transparent text-[#008470] text-sm py-1 px-3">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Verified Analysis
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <WealthScore />
          </div>
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                 <div className="grid md:grid-cols-2 gap-6">
                    <FinancialIndependence />
                    <ScoreBreakdown />
                 </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-6">
          <PersonalizedRoadmap />
        </div>
      </main>
    </div>
  );
}

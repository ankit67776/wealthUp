'use client';
import { AppHeader } from '@/components/layout/app-header';
import { WealthScore } from '@/components/dashboard/wealth-score';
import { FinancialIndependence } from '@/components/dashboard/financial-independence';
import { ScoreBreakdown } from '@/components/dashboard/score-breakdown';
import { PersonalizedRoadmap } from '@/components/dashboard/personalized-roadmap';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background antialiased">
      <AppHeader />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Hi Ankit, here's your financial snapshot</h1>
            <p className="text-muted-foreground mt-1">We have analyzed your finances to help you get a better grip.</p>
          </div>
          <Badge variant="outline" className="bg-green-100 border-green-200 text-green-700 text-sm font-medium py-1 px-3">
            <CheckCircle2 className="h-4 w-4 mr-2" />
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

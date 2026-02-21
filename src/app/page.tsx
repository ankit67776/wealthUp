'use client';
import { AppHeader } from '@/components/layout/app-header';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { WealthScore } from '@/components/dashboard/wealth-score';
import { FinancialIndependence } from '@/components/dashboard/financial-independence';
import { PersonalizedRoadmap } from '@/components/dashboard/personalized-roadmap';

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1 flex flex-col gap-6">
              <WealthScore />
              <FinancialIndependence />
            </div>
            <div className="lg:col-span-2">
              <PersonalizedRoadmap />
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

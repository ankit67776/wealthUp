'use client';
import { Button } from '@/components/ui/button';
import { Headset } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="bg-background">
      <div className="flex h-20 items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-primary">WealthUp</h1>
        <Button>
          <Headset className="mr-2 h-5 w-5" />
          Contact an Expert
        </Button>
      </div>
    </header>
  );
}

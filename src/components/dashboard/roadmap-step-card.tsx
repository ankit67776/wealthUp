'use client';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, PiggyBank, ShieldCheck, TrendingUp } from 'lucide-react';

type RoadmapStepCardProps = {
  step: number;
  title: string;
  description: string;
  status: 'active' | 'locked';
};

const icons = [PiggyBank, ShieldCheck, TrendingUp];

export function RoadmapStepCard({ step, title, description, status }: RoadmapStepCardProps) {
  const isLocked = status === 'locked';
  const Icon = icons[step - 1] || PiggyBank;

  return (
    <Card className={`flex flex-col ${isLocked ? 'bg-muted/50' : 'bg-card'}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <span className={`text-sm font-semibold ${isLocked ? 'text-muted-foreground' : 'text-primary'}`}>
            Step {step}
          </span>
          {isLocked && <Lock className="h-5 w-5 text-muted-foreground" />}
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${isLocked ? 'bg-[#E2E8F0]' : 'bg-primary/10'}`}>
          <Icon className={`h-6 w-6 ${isLocked ? 'text-muted-foreground' : 'text-primary'}`} />
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <h3 className={`text-lg font-semibold ${isLocked ? 'text-muted-foreground' : 'text-card-foreground'}`}>{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" disabled={isLocked}>
          {isLocked ? 'Locked' : 'Get Started'}
        </Button>
      </CardFooter>
    </Card>
  );
}

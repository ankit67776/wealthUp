'use client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { RoadmapStepCard } from "./roadmap-step-card";

const roadmapSteps = [
  {
    step: 1,
    title: 'Build your emergency fund',
    description: 'Create a safety net for unexpected events.',
    status: 'active',
  },
  {
    step: 2,
    title: 'Take a life & health insurance',
    description: 'Protect yourself and your family from financial shocks.',
    status: 'locked',
  },
  {
    step: 3,
    title: 'Invest your savings',
    description: 'Grow your wealth and achieve your long-term goals.',
    status: 'locked',
  },
];

export function PersonalizedRoadmap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your personalized roadmap</CardTitle>
        <CardDescription>We have personalized your roadmap to success based on your profile.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roadmapSteps.map((step) => (
            <RoadmapStepCard key={step.step} {...step} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

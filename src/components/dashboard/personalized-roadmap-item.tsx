'use client';
import { useState } from 'react';
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { PiggyBank, ShieldCheck, TrendingUp, HelpCircle } from 'lucide-react';
import { EmergencyFundSection } from './emergency-fund-section';
import { InvestmentPlanner } from './investment-planner';

type RoadmapStep = {
    title: string;
    description: string;
    category: string;
    priority: "low" | "medium" | "high";
};

type RoadmapItemProps = {
    step: RoadmapStep;
    value: string;
};

const categoryIcons: { [key: string]: React.ElementType } = {
    "Savings": PiggyBank,
    "Insurance": ShieldCheck,
    "Investments": TrendingUp,
    "default": HelpCircle,
};

const categorySpecificContent: { [key: string]: React.ElementType } = {
    "Build an emergency fund": EmergencyFundSection,
    "Invest your savings": () => {
      const [isOpen, setIsOpen] = useState(false);
      return (
        <div className="p-4">
          <p className="mb-4 text-sm text-muted-foreground">Get a personalized investment plan to grow your savings effectively.</p>
          <Button onClick={() => setIsOpen(true)}>Create Investment Plan</Button>
          <InvestmentPlanner open={isOpen} onOpenChange={setIsOpen} />
        </div>
      );
    },
    "Take a life & health insurance": () => (
      <div className="p-4 space-y-4">
        <p className="text-sm text-muted-foreground">
            Your life insurance cover is 50% of the recommended amount.
        </p>
        <Progress value={50} />
        <Button variant="outline">Improve my cover</Button>
      </div>
    )
};


export function PersonalizedRoadmapItem({ step, value }: RoadmapItemProps) {
    const [isChecked, setIsChecked] = useState(false);
    const Icon = categoryIcons[step.category] || categoryIcons.default;
    const SpecificContent = categorySpecificContent[step.title];

    return (
        <AccordionItem value={value} className="border-none">
            <div className="flex items-start gap-4 rounded-lg bg-card p-4 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <div className="flex-1">
                            <p className="text-sm text-muted-foreground">{step.category}</p>
                            <h3 className="font-semibold text-card-foreground">{step.title}</h3>
                        </div>
                        <Checkbox
                            checked={isChecked}
                            onCheckedChange={() => setIsChecked(!isChecked)}
                            className="h-5 w-5"
                            aria-label={`Mark ${step.title} as complete`}
                        />
                    </div>
                    <AccordionTrigger className="justify-start py-2 text-sm text-accent hover:no-underline">
                        Learn more
                    </AccordionTrigger>
                    <AccordionContent>
                        <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                        {SpecificContent && <SpecificContent />}
                    </AccordionContent>
                </div>
            </div>
        </AccordionItem>
    );
}

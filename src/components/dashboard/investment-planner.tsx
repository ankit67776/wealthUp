'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateInvestmentPlan, type GenerateInvestmentPlanOutput, type GenerateInvestmentPlanInput } from '@/ai/flows/generate-investment-plan-flow';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Pie, PieChart, Cell } from "recharts"
import { Loader2, Wand2 } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

const formSchema = z.object({
  riskProfile: z.enum(['conservative', 'moderately conservative', 'moderate', 'moderately aggressive', 'aggressive']),
  financialGoals: z.string().min(1, 'Please list at least one financial goal.'),
  currentAge: z.coerce.number().int().positive().min(18).max(100),
  retirementAge: z.coerce.number().int().positive().min(18).max(100).optional(),
});

const CHART_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

type InvestmentPlannerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function InvestmentPlanner({ open, onOpenChange }: InvestmentPlannerProps) {
  const [plan, setPlan] = useState<GenerateInvestmentPlanOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      riskProfile: 'moderate',
      financialGoals: 'Retirement, buy a house',
      currentAge: 30,
      retirementAge: 65,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setPlan(null);
    try {
      const input: GenerateInvestmentPlanInput = {
        ...values,
        financialGoals: values.financialGoals.split(',').map(g => g.trim()),
      };
      const result = await generateInvestmentPlan(input);
      setPlan(result);
    } catch (error) {
      console.error("Failed to generate investment plan:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate an investment plan. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  const chartData = plan?.recommendedAllocation || [];
  const chartConfig = plan ? Object.fromEntries(
    plan.recommendedAllocation.map(item => [item.assetClass, { label: item.assetClass }])
  ) : {};

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>AI Investment Planner</DialogTitle>
          <DialogDescription>
            Get a personalized investment plan based on your profile and goals.
          </DialogDescription>
        </DialogHeader>
        <div className="grid md:grid-cols-2 gap-8 py-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="riskProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Risk Profile</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select your risk tolerance" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="conservative">Conservative</SelectItem>
                        <SelectItem value="moderately conservative">Moderately Conservative</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="moderately aggressive">Moderately Aggressive</SelectItem>
                        <SelectItem value="aggressive">Aggressive</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="financialGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Financial Goals</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Retirement, Buy a house, Kid's education" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="currentAge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Age</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="retirementAge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Retirement Age</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Plan
              </Button>
            </form>
          </Form>

          <div className="space-y-4">
            {loading && (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
              </div>
            )}
            {plan && (
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-primary">{plan.title}</h3>
                  <p className="text-sm text-muted-foreground">{plan.summary}</p>
                  
                  <div className="h-[250px] w-full">
                    <ChartContainer config={chartConfig} className="w-full h-full">
                       <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="allocationPercentage" hideLabel />} />
                        <Pie data={chartData} dataKey="allocationPercentage" nameKey="assetClass" innerRadius={60}>
                          {chartData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ChartContainer>
                  </div>
                  
                  <div className="space-y-2">
                    {plan.recommendedAllocation.map((item, index) => (
                      <div key={item.assetClass} className="text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }} />
                          <span className="font-semibold">{item.assetClass}: {item.allocationPercentage}%</span>
                        </div>
                        <p className="pl-5 text-muted-foreground">{item.rationale}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="font-semibold">Next Steps:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground">
                      {plan.nextSteps.map((step, i) => <li key={i}>{step}</li>)}
                    </ul>
                  </div>

                  <p className="text-xs text-muted-foreground italic">{plan.disclaimer}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

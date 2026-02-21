'use server';
/**
 * @fileOverview A personalized roadmap generation AI agent.
 *
 * - generatePersonalizedRoadmap - A function that generates a personalized roadmap based on financial situation.
 * - GeneratePersonalizedRoadmapInput - The input type for the generatePersonalizedRoadmap function.
 * - GeneratePersonalizedRoadmapOutput - The return type for the generatePersonalizedRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedRoadmapInputSchema = z.object({
  currentWealthUpScore: z.number().describe('The user\'s current WealthUp score (0-100).'),
  monthlyIncome: z.number().describe('The user\'s monthly income.'),
  monthlyExpenses: z.number().describe('The user\'s monthly expenses.'),
  totalSavings: z.number().describe('The user\'s total current savings.'),
  totalInvestments: z.number().describe('The user\'s total current investments.'),
  riskProfile: z.enum(['conservative', 'moderate', 'aggressive']).describe('The user\'s investment risk profile.'),
  financialGoals: z.array(z.string()).describe('A list of the user\'s specific financial goals (e.g., "buy a house", "retire early").'),
});
export type GeneratePersonalizedRoadmapInput = z.infer<typeof GeneratePersonalizedRoadmapInputSchema>;

const RoadmapStepSchema = z.object({
  title: z.string().describe('A concise title for the actionable step.'),
  description: z.string().describe('A detailed explanation of the step, why it\'s important, and how to achieve it.'),
  category: z.string().describe('The financial category this step belongs to (e.g., "Savings", "Investments", "Debt Management", "Budgeting").'),
  priority: z.enum(['low', 'medium', 'high']).describe('The priority of this step.'),
});

const GeneratePersonalizedRoadmapOutputSchema = z.object({
  roadmap: z.array(RoadmapStepSchema).describe('An array of actionable steps to improve the user\'s WealthUp score.'),
  summary: z.string().describe('A brief summary of the overall roadmap and its expected impact.'),
});
export type GeneratePersonalizedRoadmapOutput = z.infer<typeof GeneratePersonalizedRoadmapOutputSchema>;

export async function generatePersonalizedRoadmap(
  input: GeneratePersonalizedRoadmapInput
): Promise<GeneratePersonalizedRoadmapOutput> {
  return generatePersonalizedRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedRoadmapPrompt',
  input: {schema: GeneratePersonalizedRoadmapInputSchema},
  output: {schema: GeneratePersonalizedRoadmapOutputSchema},
  prompt: `You are a financial advisor AI assistant specializing in helping users improve their WealthUp score and achieve financial independence.
Your goal is to provide a personalized roadmap with actionable steps based on the user's financial situation.

Here is the user's financial situation:
- Current WealthUp Score: {{{currentWealthUpScore}}}
- Monthly Income: {{{monthlyIncome}}}
- Monthly Expenses: {{{monthlyExpenses}}}
- Total Savings: {{{totalSavings}}}
- Total Investments: {{{totalInvestments}}}
- Risk Profile: {{{riskProfile}}}
- Financial Goals: {{#each financialGoals}}- {{{this}}}{{/each}}

Based on this information, generate a personalized roadmap. The roadmap should consist of actionable steps designed to improve the user's WealthUp score and help them achieve their financial goals. Each step should include a title, a detailed description, a category, and a priority (low, medium, high).
Finally, provide a brief overall summary of the roadmap.

Consider the following areas for actionable steps:
- Budgeting and expense reduction
- Increasing savings rate
- Optimizing investment allocations based on risk profile and goals
- Debt management
- Emergency fund building
- Income diversification
- Insurance review (life, health, disability)

Ensure the steps are practical, achievable, and directly contribute to financial well-being and WealthUp score improvement.
`,
});

const generatePersonalizedRoadmapFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedRoadmapFlow',
    inputSchema: GeneratePersonalizedRoadmapInputSchema,
    outputSchema: GeneratePersonalizedRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

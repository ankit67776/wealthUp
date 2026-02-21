'use server';
/**
 * @fileOverview An AI agent that generates a custom investment plan.
 *
 * - generateInvestmentPlan - A function that handles the investment plan generation process.
 * - GenerateInvestmentPlanInput - The input type for the generateInvestmentPlan function.
 * - GenerateInvestmentPlanOutput - The return type for the generateInvestmentPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInvestmentPlanInputSchema = z.object({
  riskProfile: z
    .enum([
      'conservative',
      'moderately conservative',
      'moderate',
      'moderately aggressive',
      'aggressive',
    ])
    .describe(
      'The user\'s risk tolerance, ranging from conservative to aggressive.'
    ),
  financialGoals: z
    .array(z.string())
    .describe(
      'A list of the user\'s financial goals, e.g., retirement, buying a house, child\'s education.'
    ),
  currentAge: z
    .number()
    .int()
    .positive()
    .describe('The user\'s current age.'),
  retirementAge: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('The user\'s target retirement age, if applicable.'),
  investmentHorizonYears: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('The number of years until the user needs access to their investments for a specific goal.'),
});
export type GenerateInvestmentPlanInput = z.infer<
  typeof GenerateInvestmentPlanInputSchema
>;

const InvestmentRecommendationSchema = z.object({
  assetClass: z.string().describe('The type of asset class, e.g., Stocks, Bonds, Real Estate, Alternatives.'),
  allocationPercentage: z.number().min(0).max(100).describe('The recommended percentage of the portfolio to allocate to this asset class.'),
  rationale: z.string().describe('The reasoning behind this allocation.'),
});

const GenerateInvestmentPlanOutputSchema = z.object({
  title: z.string().describe('A title for the investment plan.'),
  summary: z.string().describe('A brief summary of the investment plan.'),
  recommendedAllocation: z
    .array(InvestmentRecommendationSchema)
    .describe(
      'A detailed breakdown of recommended asset allocations based on the user\'s profile.'
    ),
  nextSteps: z
    .array(z.string())
    .describe('Actionable next steps for the user to implement the plan.'),
  disclaimer: z
    .string()
    .describe(
      'A disclaimer stating that this is not financial advice and users should consult a professional.'
    ),
});
export type GenerateInvestmentPlanOutput = z.infer<
  typeof GenerateInvestmentPlanOutputSchema
>;

export async function generateInvestmentPlan(
  input: GenerateInvestmentPlanInput
): Promise<GenerateInvestmentPlanOutput> {
  return generateInvestmentPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInvestmentPlanPrompt',
  input: {schema: GenerateInvestmentPlanInputSchema},
  output: {schema: GenerateInvestmentPlanOutputSchema},
  prompt: `You are an expert financial advisor specializing in personalized investment planning.
Your goal is to generate a custom investment plan tailored to the user's individual risk profile and financial goals.

User Profile:
- Current Age: {{{currentAge}}} years old
- Risk Profile: {{{riskProfile}}}
- Financial Goals: {{#each financialGoals}}- {{{this}}}{{/each}}
{{#if retirementAge}}- Target Retirement Age: {{{retirementAge}}} years old{{/if}}
{{#if investmentHorizonYears}}- Investment Horizon: {{{investmentHorizonYears}}} years{{/if}}

Based on the information provided, create a comprehensive investment plan. The plan should include:
1. A clear title.
2. A summary of the plan.
3. Recommended asset allocations with percentages and a brief rationale for each asset class (e.g., Stocks, Bonds, Real Estate, Alternatives).
4. Actionable next steps the user can take.
5. A standard financial disclaimer.

Ensure the plan is realistic and aligns with the user's risk tolerance and objectives.

Example Output Structure (ensure all fields are populated and in JSON format):
{
  "title": "Your Personalized Investment Plan",
  "summary": "This plan is designed to help you achieve your financial goals...",
  "recommendedAllocation": [
    {
      "assetClass": "Stocks",
      "allocationPercentage": 60,
      "rationale": "To capture long-term growth..."
    },
    {
      "assetClass": "Bonds",
      "allocationPercentage": 30,
      "rationale": "To provide stability and income..."
    }
  ],
  "nextSteps": [
    "Review this plan with a certified financial planner.",
    "Open an investment account if you don't already have one."
  ],
  "disclaimer": "This plan is for informational purposes only and does not constitute financial advice. Consult a qualified financial professional before making any investment decisions."
}`,
});

const generateInvestmentPlanFlow = ai.defineFlow(
  {
    name: 'generateInvestmentPlanFlow',
    inputSchema: GenerateInvestmentPlanInputSchema,
    outputSchema: GenerateInvestmentPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

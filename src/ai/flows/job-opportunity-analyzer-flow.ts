'use server';
/**
 * @fileOverview A Genkit flow that analyzes a user's skills to identify high-demand job roles and market opportunities.
 *
 * - analyzeJobOpportunities - A function that identifies job roles based on user skills.
 * - JobOpportunityAnalyzerInput - The input type for the analyzeJobOpportunities function.
 * - JobOpportunityAnalyzerOutput - The return type for the analyzeJobOpportunities function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const JobOpportunityAnalyzerInputSchema = z.object({
  skills: z.array(z.string()).describe('A list of the user\'s existing skills.'),
});
export type JobOpportunityAnalyzerInput = z.infer<typeof JobOpportunityAnalyzerInputSchema>;

const JobOpportunitySchema = z.object({
  role: z.string().describe('The title of the job role.'),
  companyType: z.string().describe('The type of company where this role is in high demand.'),
  estimatedSalary: z.string().describe('The estimated annual salary range for this role.'),
  matchReason: z.string().describe('Why this role is a perfect match for the user\'s skills.'),
});

const JobOpportunityAnalyzerOutputSchema = z.object({
  opportunities: z.array(JobOpportunitySchema).length(3).describe('Three high-demand job opportunities.'),
});
export type JobOpportunityAnalyzerOutput = z.infer<typeof JobOpportunityAnalyzerOutputSchema>;

export async function analyzeJobOpportunities(
  input: JobOpportunityAnalyzerInput
): Promise<JobOpportunityAnalyzerOutput> {
  return jobOpportunityAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobOpportunityAnalyzerPrompt',
  input: { schema: JobOpportunityAnalyzerInputSchema },
  output: { schema: JobOpportunityAnalyzerOutputSchema },
  prompt: `You are an expert Career Strategist and Market Analyst.
Analyze the following skills:
{{#each skills}}
- {{{this}}}
{{/each}}

Identify 3 high-demand job roles or "Market Opportunities" that are currently trending for someone with these specific skills. 
For each opportunity, provide:
1. The Role Title.
2. The Company Type (e.g., Tech Unicorn, Global Agency, Web3 Startup).
3. An Estimated Salary Range (USD).
4. A brief explanation of why this matches their unique skill profile.

Focus on roles that offer high growth and competitive compensation.`,
});

const jobOpportunityAnalyzerFlow = ai.defineFlow(
  {
    name: 'jobOpportunityAnalyzerFlow',
    inputSchema: JobOpportunityAnalyzerInputSchema,
    outputSchema: JobOpportunityAnalyzerOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to analyze job opportunities.');
    }
    return output;
  }
);

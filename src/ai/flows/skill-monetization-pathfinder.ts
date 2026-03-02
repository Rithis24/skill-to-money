'use server';
/**
 * @fileOverview A Genkit flow that acts as a "Monetization Consultant" to help users identify ways to monetize their skills.
 *
 * - skillMonetizationPathfinder - A function that generates monetization strategies based on user skills.
 * - SkillMonetizationPathfinderInput - The input type for the skillMonetizationPathfinder function.
 * - SkillMonetizationPathfinderOutput - The return type for the skillMonetizationPathfinder function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SkillMonetizationPathfinderInputSchema = z.object({
  userSkills: z.array(z.string()).describe('A list of hard and soft skills the user possesses.'),
});
export type SkillMonetizationPathfinderInput = z.infer<typeof SkillMonetizationPathfinderInputSchema>;

const SkillMonetizationPathfinderOutputSchema = z.object({
  monetizationStrategies: z.array(
    z.object({
      title: z.string().describe('A concise title for the monetization strategy.'),
      description: z.string().describe('A detailed explanation of how to execute this monetization strategy immediately.'),
    })
  ).min(3).max(3).describe('Three distinct and actionable ways to immediately monetize the user\'s skills.'),
});
export type SkillMonetizationPathfinderOutput = z.infer<typeof SkillMonetizationPathfinderOutputSchema>;

export async function skillMonetizationPathfinder(input: SkillMonetizationPathfinderInput): Promise<SkillMonetizationPathfinderOutput> {
  return skillMonetizationPathfinderFlow(input);
}

const skillMonetizationPrompt = ai.definePrompt({
  name: 'skillMonetizationPrompt',
  input: { schema: SkillMonetizationPathfinderInputSchema },
  output: { schema: SkillMonetizationPathfinderOutputSchema },
  prompt: `You are an expert "Monetization Consultant". Your goal is to help users identify immediate ways to monetize their existing skills.

The user has provided the following skills:
{{#each userSkills}}
- {{{this}}}
{{/each}}

Based on these skills and current market trends (e.g., freelancing, SaaS, content creation, consulting), provide EXACTLY three distinct and actionable ways the user can immediately make money. For each strategy, include a concise title and a detailed explanation of how to get started.

Ensure the strategies are practical, distinct, and focus on immediate earning potential.`,
});

const skillMonetizationPathfinderFlow = ai.defineFlow(
  {
    name: 'skillMonetizationPathfinderFlow',
    inputSchema: SkillMonetizationPathfinderInputSchema,
    outputSchema: SkillMonetizationPathfinderOutputSchema,
  },
  async (input) => {
    const { output } = await skillMonetizationPrompt(input);
    return output!;
  }
);

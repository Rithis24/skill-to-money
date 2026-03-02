'use server';
/**
 * @fileOverview An AI agent that analyzes a user's existing skills to identify a high-value skill gap
 * and provides a learning roadmap to bridge that gap.
 *
 * - analyzeHighValueSkillGap - A function that analyzes the user's skills and provides a high-value skill gap analysis.
 * - HighValueSkillGapAnalyzerInput - The input type for the analyzeHighValueSkillGap function.
 * - HighValueSkillGapAnalyzerOutput - The return type for the analyzeHighValueSkillGap function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const HighValueSkillGapAnalyzerInputSchema = z.object({
  existingSkills: z.array(z.string()).describe('A list of the user\'s existing hard and soft skills.'),
});
export type HighValueSkillGapAnalyzerInput = z.infer<typeof HighValueSkillGapAnalyzerInputSchema>;

const HighValueSkillGapAnalyzerOutputSchema = z.object({
  highValueSkill: z.string().describe('A single high-value skill that the user is currently missing.'),
  earningPotentialImpact: z.string().describe('An explanation of how acquiring this skill would significantly boost the user\'s earning potential.'),
  learningRoadmap: z.array(z.string()).describe('A step-by-step learning roadmap to acquire the high-value skill, including general resources or approaches.'),
});
export type HighValueSkillGapAnalyzerOutput = z.infer<typeof HighValueSkillGapAnalyzerOutputSchema>;

export async function analyzeHighValueSkillGap(
  input: HighValueSkillGapAnalyzerInput
): Promise<HighValueSkillGapAnalyzerOutput> {
  return highValueSkillGapAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'highValueSkillGapAnalyzerPrompt',
  input: { schema: HighValueSkillGapAnalyzerInputSchema },
  output: { schema: HighValueSkillGapAnalyzerOutputSchema },
  prompt: `You are an expert "Monetization Consultant" AI. Your goal is to help users identify and acquire skills that will significantly increase their earning potential.

Analyze the user's existing skills and identify ONE single, high-value skill that they are currently missing. This missing skill, if acquired, should have the potential to double their current earning potential.

Then, provide a clear, step-by-step learning roadmap for acquiring this identified high-value skill. The roadmap should include actionable steps and general types of resources (e.g., online courses, certifications, projects, mentorship) they should pursue.

Existing Skills: {{{existingSkills}}}

Consider current market trends in freelancing, SaaS, content creation, and consulting when identifying the high-value skill.`,
});

const highValueSkillGapAnalyzerFlow = ai.defineFlow(
  {
    name: 'highValueSkillGapAnalyzerFlow',
    inputSchema: HighValueSkillGapAnalyzerInputSchema,
    outputSchema: HighValueSkillGapAnalyzerOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

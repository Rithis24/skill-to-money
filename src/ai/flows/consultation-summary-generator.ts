'use server';
/**
 * @fileOverview A Genkit flow that generates a comprehensive 'Success Card' summary
 * of a user's consultation, including personalized profit paths and a skill improvement roadmap.
 *
 * - consultationSummaryGenerator - A function that generates the consultation summary.
 * - ConsultationSummaryGeneratorInput - The input type for the consultationSummaryGenerator function.
 * - ConsultationSummaryGeneratorOutput - The return type for the consultationSummaryGenerator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ConsultationSummaryGeneratorInputSchema = z.object({
  consultationHistory: z.string().describe('The complete transcript of the consultation chat.'),
});
export type ConsultationSummaryGeneratorInput = z.infer<typeof ConsultationSummaryGeneratorInputSchema>;

const SuccessCardProfitPathSchema = z.object({
  title: z.string().describe('A concise title for the monetization strategy.'),
  description: z.string().describe('A detailed explanation of how to make money with this strategy.'),
});

const SuccessCardGapAnalysisSchema = z.object({
  highValueSkill: z.string().describe('The identified high-value skill that would double earning potential.'),
  learningRoadmap: z.string().describe('A step-by-step roadmap for learning the high-value skill.'),
});

const ConsultationSummaryGeneratorOutputSchema = z.object({
  profitPaths: z.array(SuccessCardProfitPathSchema).length(3).describe('Three distinct ways to make money immediately with current skills.'),
  gapAnalysis: SuccessCardGapAnalysisSchema.describe('Identified high-value skill and a learning roadmap to double earning potential.'),
});
export type ConsultationSummaryGeneratorOutput = z.infer<typeof ConsultationSummaryGeneratorOutputSchema>;

export async function consultationSummaryGenerator(
  input: ConsultationSummaryGeneratorInput
): Promise<ConsultationSummaryGeneratorOutput> {
  return consultationSummaryGeneratorFlow(input);
}

const consultationSummaryPrompt = ai.definePrompt({
  name: 'consultationSummaryPrompt',
  input: { schema: ConsultationSummaryGeneratorInputSchema },
  output: { schema: ConsultationSummaryGeneratorOutputSchema },
  prompt: `You are an expert "Monetization Consultant" and "AI Architect".
Your task is to analyze the provided consultation chat history and generate a "Success Card" summary.
This summary must be highly actionable, concise, and structured according to the specified output format.

Extract the following information:
1.  **Profit Paths**: Identify 3 distinct, immediate ways the user can make money with their current skills. For each, provide a clear title and a brief description.
2.  **Gap Analysis**: Identify one "High-Value Skill" that the user is missing but would significantly increase their earning potential (e.g., double it). Also, provide a clear, step-by-step learning roadmap for acquiring this skill.

Ensure the output is strictly in JSON format as described by the output schema. Avoid any conversational filler or extra text outside the JSON.

Consultation History:
{{{consultationHistory}}}`,
});

const consultationSummaryGeneratorFlow = ai.defineFlow(
  {
    name: 'consultationSummaryGeneratorFlow',
    inputSchema: ConsultationSummaryGeneratorInputSchema,
    outputSchema: ConsultationSummaryGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await consultationSummaryPrompt(input);
    if (!output) {
      throw new Error('Failed to generate consultation summary.');
    }
    return output;
  }
);

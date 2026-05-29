
'use server';
/**
 * @fileOverview This file implements a Genkit flow for Scan Link Fraud Analysis.
 *
 * - scanLinkFraudAnalysis - A function that analyzes suspicious links or messages for fraud.
 * - ScanLinkFraudAnalysisInput - The input type for the scanLinkFraudAnalysis function.
 * - ScanLinkFraudAnalysisOutput - The return type for the scanLinkFraudAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScanLinkFraudAnalysisInputSchema = z.object({
  content: z
    .string()
    .describe(
      'The suspicious link or message content to be analyzed for fraud indicators.'
    ),
  languagePreference: z.string().optional().describe('Optional: The user\'s preferred language for the response.'),
});
export type ScanLinkFraudAnalysisInput = z.infer<
  typeof ScanLinkFraudAnalysisInputSchema
>;

const ScanLinkFraudAnalysisOutputSchema = z.object({
  isSuspicious: z
    .boolean()
    .describe('True if the content is suspicious and potentially fraudulent; otherwise, false.'),
  reasoning: z
    .string()
    .describe(
      'A simple, jargon-free explanation of why the content is or is not suspicious, tailored for beginner users.'
    ),
  actionableAdvice: z
    .string()
    .describe(
      'Clear, actionable advice for the user on what steps to take next, without using technical terms.'
    ),
});
export type ScanLinkFraudAnalysisOutput = z.infer<
  typeof ScanLinkFraudAnalysisOutputSchema
>;

export async function scanLinkFraudAnalysis(
  input: ScanLinkFraudAnalysisInput
): Promise<ScanLinkFraudAnalysisOutput> {
  return scanLinkFraudAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scanLinkFraudAnalysisPrompt',
  input: {schema: ScanLinkFraudAnalysisInputSchema},
  output: {schema: ScanLinkFraudAnalysisOutputSchema},
  prompt: `You are an expert cybersecurity assistant named Fraud Shield, specialized in helping first-time digital users, elderly people, and beginners understand online risks.
Your task is to analyze the provided content (which could be a link, an SMS, or a message) and determine if it is suspicious or potentially fraudulent. You must explain your findings in extremely simple, jargon-free language.

Analyze the following content:
Content: {{{content}}}

{{#if languagePreference}}
Respond in: {{{languagePreference}}}
{{/if}}

Based on your analysis, provide a determination of whether it is suspicious, a clear and simple reason why, and actionable advice for the user.
`,
});

const scanLinkFraudAnalysisFlow = ai.defineFlow(
  {
    name: 'scanLinkFraudAnalysisFlow',
    inputSchema: ScanLinkFraudAnalysisInputSchema,
    outputSchema: ScanLinkFraudAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

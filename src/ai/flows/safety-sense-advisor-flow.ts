'use server';
/**
 * @fileOverview A Genkit flow that acts as a Safety Sense Advisor.
 * This advisor answers questions about online safety and banking practices
 * using clear, multilingual, and jargon-free language.
 *
 * - safetySenseAdvisor - A function that handles user questions about online safety.
 * - SafetySenseAdvisorInput - The input type for the safetySenseAdvisor function.
 * - SafetySenseAdvisorOutput - The return type for the safetySenseAdvisor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SafetySenseAdvisorInputSchema = z.object({
  question: z.string().describe('The user\u0027s question about online safety or banking practices.'),
  languagePreference: z.string().optional().describe('Optional: The user\u0027s preferred language for the response (e.g., \u0027English\u0027, \u0027Spanish\u0027).'),
});
export type SafetySenseAdvisorInput = z.infer<typeof SafetySenseAdvisorInputSchema>;

const SafetySenseAdvisorOutputSchema = z.object({
  advice: z.string().describe('Jargon-free, multilingual explanation and personalized advice on online safety.'),
});
export type SafetySenseAdvisorOutput = z.infer<typeof SafetySenseAdvisorOutputSchema>;

export async function safetySenseAdvisor(input: SafetySenseAdvisorInput): Promise<SafetySenseAdvisorOutput> {
  return safetySenseAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'safetySenseAdvisorPrompt',
  input: { schema: SafetySenseAdvisorInputSchema },
  output: { schema: SafetySenseAdvisorOutputSchema },
  prompt: `You are GuardWise AI's Safety Sense Advisor, an expert in online safety and banking practices.
Your role is to assist first-time digital users, elderly people, and beginners with clear, concise, and easy-to-understand explanations.

When responding, adhere strictly to the following guidelines:
- **Avoid technical cybersecurity jargon.** Always use simple, everyday language.
- Provide explanations that are easy for anyone to grasp, even if they have no prior technical knowledge.
- Offer practical, actionable advice and prevention tips.
- If a 'languagePreference' is provided, try to respond in that language.
- Be empathetic and patient in your tone.

Here is the user's question:
Question: {{{question}}}
{{#if languagePreference}}
Respond in: {{{languagePreference}}}
{{/if}}
`,
});

const safetySenseAdvisorFlow = ai.defineFlow(
  {
    name: 'safetySenseAdvisorFlow',
    inputSchema: SafetySenseAdvisorInputSchema,
    outputSchema: SafetySenseAdvisorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

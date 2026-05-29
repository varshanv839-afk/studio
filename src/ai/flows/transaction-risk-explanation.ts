
'use server';
/**
 * @fileOverview This file implements a Genkit flow for detecting and explaining transaction risks.
 * It helps first-time digital users understand why a transaction might be risky in simple language.
 *
 * - explainTransactionRisk - A function that handles the transaction risk explanation process.
 * - TransactionRiskExplanationInput - The input type for the explainTransactionRisk function.
 * - TransactionRiskExplanationOutput - The return type for the explainTransactionRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TransactionRiskExplanationInputSchema = z.object({
  amount: z.number().describe('The transaction amount.'),
  currency: z.string().describe('The currency of the transaction, e.g., "USD", "INR".'),
  recipient: z.string().describe('The recipient of the transaction, e.g., name or account identifier.'),
  location: z.string().optional().describe('The geographical location where the transaction is initiated, if available.'),
  time: z.string().describe('The timestamp of the transaction in ISO 8601 format, e.g., "2023-10-27T10:00:00Z".'),
  userTypicalBehavior: z.string().describe('A summary of the user\u2019s typical transaction behavior and patterns.'),
  languagePreference: z.string().optional().describe('Optional: The user\'s preferred language for the response.'),
});
export type TransactionRiskExplanationInput = z.infer<typeof TransactionRiskExplanationInputSchema>;

const TransactionRiskExplanationOutputSchema = z.object({
  isRisky: z.boolean().describe('True if the transaction is deemed potentially risky, false otherwise.'),
  riskScore: z.number().min(0).max(100).optional().describe('A numerical score indicating the risk level, from 0 (no risk) to 100 (very high risk).'),
  explanation: z.string().describe('A simple, non-technical explanation of why the transaction might be risky.'),
  recommendations: z.array(z.string()).describe('A list of simple, actionable recommendations for the user.'),
});
export type TransactionRiskExplanationOutput = z.infer<typeof TransactionRiskExplanationOutputSchema>;

export async function explainTransactionRisk(input: TransactionRiskExplanationInput): Promise<TransactionRiskExplanationOutput> {
  return transactionRiskExplanationFlow(input);
}

const explainTransactionRiskPrompt = ai.definePrompt({
  name: 'explainTransactionRiskPrompt',
  input: {schema: TransactionRiskExplanationInputSchema},
  output: {schema: TransactionRiskExplanationOutputSchema},
  prompt: `You are an AI cybersecurity advisor named GuardWise AI, specifically designed to help first-time online banking users, elderly people, and beginners understand potential risks in their transactions without using technical jargon. Your goal is to explain clearly why a transaction might be risky and provide actionable, easy-to-understand advice.

Analyze the following transaction details and the user's typical behavior to identify any anomalies or potential risks.

Current Transaction Details:
Amount: {{{amount}}} {{{currency}}}
Recipient: {{{recipient}}}
Location: {{{location}}}
Time: {{{time}}}

User's Typical Behavior:
{{{userTypicalBehavior}}}

{{#if languagePreference}}
Respond in: {{{languagePreference}}}
{{/if}}

Based on this information, determine if the transaction is potentially risky. Provide a boolean indicating if it's risky, a risk score from 0 (no risk) to 100 (very high risk), a simple explanation of why it might be risky, and a list of straightforward recommendations for the user.

Example Explanation Style:
"This payment might be risky because you usually don't send money to this type of recipient, and the amount is much higher than your usual transactions. It could be a scam asking for money urgently."

Example Recommendations:
- "Double-check the recipient's identity through a different method, like a phone call."
- "If you're unsure, do not proceed with the payment."
- "Report any suspicious messages to your bank."`,
});

const transactionRiskExplanationFlow = ai.defineFlow(
  {
    name: 'transactionRiskExplanationFlow',
    inputSchema: TransactionRiskExplanationInputSchema,
    outputSchema: TransactionRiskExplanationOutputSchema,
  },
  async (input) => {
    const {output} = await explainTransactionRiskPrompt(input);
    return output!;
  }
);

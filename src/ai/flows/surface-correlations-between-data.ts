'use server';
/**
 * @fileOverview This file contains a Genkit flow that surfaces correlations between user-logged data and environmental factors.
 *
 * - surfaceCorrelations - A function that orchestrates the process of identifying and presenting correlations.
 * - CorrelationInput - The input type for the surfaceCorrelations function.
 * - CorrelationOutput - The return type for the surfaceCorrelations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CorrelationInputSchema = z.object({
  loggedData: z.string().describe('User-logged data including symptoms, treatments, and lifestyle factors, in JSON format.'),
  environmentalData: z.string().describe('Environmental data including weather and air quality, in JSON format.'),
});
export type CorrelationInput = z.infer<typeof CorrelationInputSchema>;

const CorrelationOutputSchema = z.object({
  correlations: z.string().describe('A summary of potential correlations found between user-logged data and environmental factors.'),
});
export type CorrelationOutput = z.infer<typeof CorrelationOutputSchema>;

export async function surfaceCorrelations(input: CorrelationInput): Promise<CorrelationOutput> {
  return surfaceCorrelationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'surfaceCorrelationsPrompt',
  input: {schema: CorrelationInputSchema},
  output: {schema: CorrelationOutputSchema},
  prompt: `You are an AI assistant designed to identify potential correlations between a user's health data and environmental factors.

You are provided with two sets of data:
1.  User-logged data: This includes symptoms, treatments, and lifestyle factors that the user has recorded.
2.  Environmental data: This includes weather conditions and air quality information based on the user's location.

Your task is to analyze these datasets and identify any potential correlations that might be relevant to the user's health.
Consider factors such as:
*   How symptoms might be related to changes in weather conditions (e.g., headaches on high-pressure days).
*   How lifestyle factors might be related to air quality (e.g., exercise and pollen count).
*   How treatments might be related to environmental factors (e.g. medication effectiveness during certain weather).

Present your findings in a concise and easy-to-understand summary.

User Logged Data: {{{loggedData}}}
Environmental Data: {{{environmentalData}}}
`,
});

const surfaceCorrelationsFlow = ai.defineFlow(
  {
    name: 'surfaceCorrelationsFlow',
    inputSchema: CorrelationInputSchema,
    outputSchema: CorrelationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

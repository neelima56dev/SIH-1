'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing a farmer's query and providing agricultural advice.
 *
 * - analyzeQueryAndProvideAdvice - A function that takes a farmer's query and returns agricultural advice.
 * - AnalyzeQueryAndProvideAdviceInput - The input type for the analyzeQueryAndProvideAdvice function.
 * - AnalyzeQueryAndProvideAdviceOutput - The return type for the analyzeQueryAndProvideAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeQueryAndProvideAdviceInputSchema = z.object({
  query: z.string().describe('The farmer\'s query, which can be text, voice, or an image description.'),
  language: z.string().describe('The language of the query (e.g., Malayalam, English).'),
  location: z.string().optional().describe('The location of the farm.'),
});
export type AnalyzeQueryAndProvideAdviceInput = z.infer<
  typeof AnalyzeQueryAndProvideAdviceInputSchema
>;

const AnalyzeQueryAndProvideAdviceOutputSchema = z.object({
  advice: z.string().describe('The agricultural advice provided to the farmer.'),
});
export type AnalyzeQueryAndProvideAdviceOutput = z.infer<
  typeof AnalyzeQueryAndProvideAdviceOutputSchema
>;

export async function analyzeQueryAndProvideAdvice(
  input: AnalyzeQueryAndProvideAdviceInput
): Promise<AnalyzeQueryAndProvideAdviceOutput> {
  return analyzeQueryAndProvideAdviceFlow(input);
}

const analyzeQueryPrompt = ai.definePrompt({
  name: 'analyzeQueryPrompt',
  input: {schema: AnalyzeQueryAndProvideAdviceInputSchema},
  output: {schema: AnalyzeQueryAndProvideAdviceOutputSchema},
  prompt: `You are an AI assistant providing agricultural advice to farmers.

You will receive a query from a farmer, along with their language and optional location.
Based on the query, provide relevant agricultural advice.

Language: {{{language}}}
Location: {{{location}}}
Query: {{{query}}}`,
});

const analyzeQueryAndProvideAdviceFlow = ai.defineFlow(
  {
    name: 'analyzeQueryAndProvideAdviceFlow',
    inputSchema: AnalyzeQueryAndProvideAdviceInputSchema,
    outputSchema: AnalyzeQueryAndProvideAdviceOutputSchema,
  },
  async input => {
    const {output} = await analyzeQueryPrompt(input);
    return output!;
  }
);

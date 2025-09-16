'use server';

/**
 * @fileOverview Automatically detects the farmer's location, current weather, and crops being grown to provide more accurate and context-aware advice.
 *
 * - automaticallyDetectContext - A function that automatically detects context and provides agricultural advice.
 * - AutomaticallyDetectContextInput - The input type for the automaticallyDetectContext function.
 * - AutomaticallyDetectContextOutput - The return type for the automaticallyDetectContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomaticallyDetectContextInputSchema = z.object({
  query: z.string().describe('The farmer’s query in text, voice, or image format.'),
});
export type AutomaticallyDetectContextInput = z.infer<typeof AutomaticallyDetectContextInputSchema>;

const AutomaticallyDetectContextOutputSchema = z.object({
  advice: z.string().describe('Context-aware advice based on the farmer’s query, location, weather, and crops.'),
});
export type AutomaticallyDetectContextOutput = z.infer<typeof AutomaticallyDetectContextOutputSchema>;

export async function automaticallyDetectContext(input: AutomaticallyDetectContextInput): Promise<AutomaticallyDetectContextOutput> {
  return automaticallyDetectContextFlow(input);
}

const detectContextPrompt = ai.definePrompt({
  name: 'detectContextPrompt',
  input: {schema: AutomaticallyDetectContextInputSchema},
  output: {schema: AutomaticallyDetectContextOutputSchema},
  prompt: `You are an agricultural expert providing advice to farmers.

  Based on the farmer's query, their location, the current weather, and the crops they are growing, provide context-aware advice.

  Farmer's Query: {{{query}}}
  Location: {{location}}
  Weather: {{weather}}
  Crops: {{crops}}`,
});

const automaticallyDetectContextFlow = ai.defineFlow(
  {
    name: 'automaticallyDetectContextFlow',
    inputSchema: AutomaticallyDetectContextInputSchema,
    outputSchema: AutomaticallyDetectContextOutputSchema,
  },
  async input => {
    // Mock location, weather, and crop data for demonstration purposes.
    const location = 'Kerala, India';
    const weather = 'Sunny, 30°C';
    const crops = 'Rice, Coconut, Spices';

    const {output} = await detectContextPrompt({
      ...input,
      location,
      weather,
      crops,
    });
    return output!;
  }
);

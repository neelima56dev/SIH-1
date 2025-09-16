'use server';

import { analyzeQueryAndProvideAdvice } from '@/ai/flows/analyze-query-and-provide-agricultural-advice';

export type Message = {
  id: string;
  role: 'user' | 'ai';
  content: string;
  image?: string;
};

export async function getAIResponse(
  query: string,
  language: string,
  location: string
): Promise<Message> {
  try {
    const result = await analyzeQueryAndProvideAdvice({
      query,
      language,
      location,
    });
    return {
      id: crypto.randomUUID(),
      role: 'ai',
      content: result.advice,
      image: 'ai-response-image',
    };
  } catch (error) {
    console.error(error);
    return {
      id: crypto.randomUUID(),
      role: 'ai',
      content:
        'Sorry, I encountered an error. Please try again or escalate to an expert.',
    };
  }
}

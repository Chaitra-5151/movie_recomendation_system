'use server';

/**
 * @fileOverview Generates an initial set of movie recommendations based on a user's text description of their preferences.
 *
 * - generateInitialRecommendations - A function that takes a text description of user preferences and returns a list of movie recommendations.
 * - GenerateInitialRecommendationsInput - The input type for the generateInitialRecommendations function.
 * - GenerateInitialRecommendationsOutput - The return type for the generateInitialRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe(
      'A free-form text description of the user preferences for movies.'
    ),
});
export type GenerateInitialRecommendationsInput = z.infer<
  typeof GenerateInitialRecommendationsInputSchema
>;

const GenerateInitialRecommendationsOutputSchema = z.object({
  movieRecommendations: z
    .array(z.string())
    .describe('A list of movie recommendations based on the user preferences.'),
});
export type GenerateInitialRecommendationsOutput = z.infer<
  typeof GenerateInitialRecommendationsOutputSchema
>;

export async function generateInitialRecommendations(
  input: GenerateInitialRecommendationsInput
): Promise<GenerateInitialRecommendationsOutput> {
  return generateInitialRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialRecommendationsPrompt',
  input: {schema: GenerateInitialRecommendationsInputSchema},
  output: {schema: GenerateInitialRecommendationsOutputSchema},
  prompt: `You are a movie expert. Given the user preferences, recommend a list of movies the user might like.

User Preferences: {{{userPreferences}}}

Return the movie recommendations as a list of movie titles.
`,
});

const generateInitialRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateInitialRecommendationsFlow',
    inputSchema: GenerateInitialRecommendationsInputSchema,
    outputSchema: GenerateInitialRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

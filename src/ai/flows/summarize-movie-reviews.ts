'use server';
/**
 * @fileOverview Summarizes movie reviews using AI to provide a concise sentiment analysis.
 *
 * - summarizeMovieReviews - A function that summarizes movie reviews.
 * - SummarizeMovieReviewsInput - The input type for the summarizeMovieReviews function.
 * - SummarizeMovieReviewsOutput - The return type for the summarizeMovieReviews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMovieReviewsInputSchema = z.object({
  movieTitle: z.string().describe('The title of the movie to summarize reviews for.'),
  reviews: z.array(z.string()).describe('An array of user reviews for the movie.'),
});
export type SummarizeMovieReviewsInput = z.infer<
  typeof SummarizeMovieReviewsInputSchema
>;

const SummarizeMovieReviewsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the movie reviews.'),
});
export type SummarizeMovieReviewsOutput = z.infer<
  typeof SummarizeMovieReviewsOutputSchema
>;

export async function summarizeMovieReviews(
  input: SummarizeMovieReviewsInput
): Promise<SummarizeMovieReviewsOutput> {
  return summarizeMovieReviewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeMovieReviewsPrompt',
  input: {schema: SummarizeMovieReviewsInputSchema},
  output: {schema: SummarizeMovieReviewsOutputSchema},
  prompt: `You are an AI expert in sentiment analysis. Summarize the following user reviews for the movie "{{movieTitle}}" into a concise summary that captures the overall sentiment. Provide the summary in one paragraph.\n\nReviews:\n{{#each reviews}}\n- {{{this}}}\n{{/each}}`,
});

const summarizeMovieReviewsFlow = ai.defineFlow(
  {
    name: 'summarizeMovieReviewsFlow',
    inputSchema: SummarizeMovieReviewsInputSchema,
    outputSchema: SummarizeMovieReviewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

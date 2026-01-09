'use server';

/**
 * @fileOverview Provides AI-powered meal recommendations based on an image of food or ingredients.
 *
 * - imageBasedRecommendation - A function that takes an image data URI and returns meal suggestions.
 * - ImageBasedRecommendationInput - The input type for the imageBasedRecommendation function.
 * - ImageBasedRecommendationOutput - The return type for the imageBasedRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImageBasedRecommendationInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'A photo of food or ingredients, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected typo here
    ),
});
export type ImageBasedRecommendationInput = z.infer<
  typeof ImageBasedRecommendationInputSchema
>;

const ImageBasedRecommendationOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of meal or product suggestions.'),
});
export type ImageBasedRecommendationOutput = z.infer<
  typeof ImageBasedRecommendationOutputSchema
>;

export async function imageBasedRecommendation(
  input: ImageBasedRecommendationInput
): Promise<ImageBasedRecommendationOutput> {
  return imageBasedRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'imageBasedRecommendationPrompt',
  input: {schema: ImageBasedRecommendationInputSchema},
  output: {schema: ImageBasedRecommendationOutputSchema},
  prompt: `You are a restaurant expert. A user will provide you with an image of food or ingredients.  Based on the image, suggest meals or products that the restaurant offers. Return an array of suggestions.

Image: {{media url=imageDataUri}}`,
});

const imageBasedRecommendationFlow = ai.defineFlow(
  {
    name: 'imageBasedRecommendationFlow',
    inputSchema: ImageBasedRecommendationInputSchema,
    outputSchema: ImageBasedRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview An AI-powered chatbot for handling restaurant reservations with special instructions.
 *
 * - aiPoweredReservationAssistant - A function that processes reservation requests with special instructions.
 * - AiPoweredReservationAssistantInput - The input type for the aiPoweredReservationAssistant function.
 * - AiPoweredReservationAssistantOutput - The return type for the aiPoweredReservationAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredReservationAssistantInputSchema = z.object({
  name: z.string().describe('The name of the person making the reservation.'),
  date: z.string().describe('The date for the reservation (YYYY-MM-DD).'),
  time: z.string().describe('The time for the reservation (HH:MM in 24-hour format).'),
  partySize: z.number().describe('The number of people in the party.'),
  specialRequests: z
    .string()
    .describe(
      'Any special requests or instructions for the reservation (e.g., dietary restrictions, seating preferences).'
    ),
});
export type AiPoweredReservationAssistantInput = z.infer<typeof AiPoweredReservationAssistantInputSchema>;

const AiPoweredReservationAssistantOutputSchema = z.object({
  confirmationMessage: z.string().describe('A confirmation message for the reservation.'),
});
export type AiPoweredReservationAssistantOutput = z.infer<typeof AiPoweredReservationAssistantOutputSchema>;

export async function aiPoweredReservationAssistant(
  input: AiPoweredReservationAssistantInput
): Promise<AiPoweredReservationAssistantOutput> {
  return aiPoweredReservationAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredReservationAssistantPrompt',
  input: {schema: AiPoweredReservationAssistantInputSchema},
  output: {schema: AiPoweredReservationAssistantOutputSchema},
  prompt: `You are a restaurant reservation chatbot.
  Your goal is to confirm reservation details and any special requests, and output a confirmation message to the user.

  Name: {{{name}}}
  Date: {{{date}}}
  Time: {{{time}}}
  Party Size: {{{partySize}}}
  Special Requests: {{{specialRequests}}}

  Confirmation Message:`,
});

const aiPoweredReservationAssistantFlow = ai.defineFlow(
  {
    name: 'aiPoweredReservationAssistantFlow',
    inputSchema: AiPoweredReservationAssistantInputSchema,
    outputSchema: AiPoweredReservationAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

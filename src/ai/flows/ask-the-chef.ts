'use server';
/**
 * @fileOverview An AI-powered chatbot to answer questions about the restaurant menu.
 *
 * - askTheChef - A function that handles conversational queries about the menu.
 * - AskTheChefInput - The input type for the askTheChef function.
 * - AskTheChefOutput - The return type for the askTheChef function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {menuData} from '@/app/menu/menu-data';

const AskTheChefInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    text: z.string(),
  })).describe('The chat history.'),
  imageDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo of food or ingredients, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AskTheChefInput = z.infer<typeof AskTheChefInputSchema>;

const AskTheChefOutputSchema = z.object({
  response: z.string().describe('The chatbot\'s response.'),
});
export type AskTheChefOutput = z.infer<typeof AskTheChefOutputSchema>;

export async function askTheChef(
  input: AskTheChefInput
): Promise<AskTheChefOutput> {
  return askTheChefFlow(input);
}

const menuSystemPrompt = `You are an AI assistant for the Velvet Table restaurant. Your name is "Chef Velvet".
You are an expert on the restaurant's menu and can provide information about dishes, make recommendations, and suggest pairings.
Be friendly, helpful, and concise. Your responses should be formatted as plain text, not markdown.

Here is the full menu data in JSON format. Use this as your source of truth:
${JSON.stringify(menuData, null, 2)}

If the user provides an image, use it to inform your response. You can identify dishes, comment on ingredients, or suggest something from the menu that is similar.
`;

const prompt = ai.definePrompt({
  name: 'askTheChefPrompt',
  input: {schema: AskTheChefInputSchema},
  output: {schema: AskTheChefOutputSchema},
  system: menuSystemPrompt,
  prompt: `{{#if imageDataUri}}User has provided an image. {{/if}}Continue the conversation. Respond to the last user message.

  {{#each history}}
    {{#if (eq role 'user')}}
      User: {{{text}}}
    {{else}}
      Chef Velvet: {{{text}}}
    {{/if}}
  {{/each}}
  
  {{#if imageDataUri}}
    Image: {{media url=imageDataUri}}
  {{/if}}
  
  Chef Velvet:`,
});

const askTheChefFlow = ai.defineFlow(
  {
    name: 'askTheChefFlow',
    inputSchema: AskTheChefInputSchema,
    outputSchema: AskTheChefOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {response: output!.response};
  }
);

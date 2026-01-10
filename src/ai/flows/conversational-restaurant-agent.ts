
'use server';
/**
 * @fileOverview A conversational AI agent for the Velvet Table restaurant.
 *
 * This agent uses tools to provide information about menu items, make recommendations,
 * and answer customer questions.
 *
 * - conversationalRestaurantAgent - The main function for the agent.
 * - ConversationalRestaurantAgentInput - The input type for the agent.
 * - ConversationalRestaurantAgentOutput - The return type for the agent.
 */

import { ai } from '@/ai/genkit';
import { menuData, type Dish } from '@/app/menu/menu-data';
import { z } from 'genkit';
import { Part } from '@genkit-ai/google-genai';

// //////////////////////////////////////////////////////////////////////////////
// Agent Input, Output, and Tools
// //////////////////////////////////////////////////////////////////////////////

const ConversationalRestaurantAgentInputSchema = z.object({
  history: z.array(z.custom<Part>()).describe('The conversation history.'),
  query: z.string().describe('The latest user query.'),
});
export type ConversationalRestaurantAgentInput = z.infer<typeof ConversationalRestaurantAgentInputSchema>;


const ConversationalRestaurantAgentOutputSchema = z.object({
  response: z.string().describe('The AI agent\'s response.'),
});
export type ConversationalRestaurantAgentOutput = z.infer<typeof ConversationalRestaurantAgentOutputSchema>;

/**
 * A tool to find menu items based on a query.
 * The AI model will decide when to use this tool based on the conversation.
 */
const findMenuItemsTool = ai.defineTool(
  {
    name: 'findMenuItems',
    description: 'Finds menu items based on a search query. Can be used to check for dishes, get prices, see ingredients, or check for vegetarian/non-vegetarian options. Also supports finding popular dishes.',
    inputSchema: z.object({
      query: z.string().describe('A search query to find relevant dishes. Can be a dish name, category, or ingredient. Can be empty if filtering by diet or popularity.'),
      diet: z.enum(['Veg', 'Non-Veg', 'any']).default('any').describe('Filter by diet (vegetarian, non-vegetarian, or any).'),
      isPopular: z.boolean().default(false).describe('Set to true to find popular, top-rated, or recommended dishes. Popular dishes are those with a rating of 4.7 or higher.'),
    }),
    outputSchema: z.array(z.custom<Dish>()),
  },
  async (input) => {
    let results = menuData;

    // Handle popularity filter
    if (input.isPopular) {
        results = results.filter((dish) => dish.rating >= 4.7);
    }
    
    // Handle diet filter
    if (input.diet && input.diet !== 'any') {
      results = results.filter((dish) => dish.diet === input.diet);
    }

    // Handle text query filter
    if (input.query) {
        const lowerCaseQuery = input.query.toLowerCase();
        results = results.filter((dish) => {
            if (lowerCaseQuery === 'popular' || lowerCaseQuery === 'recommendation') return true; // Ignore these words as they are handled by isPopular
            const nameMatch = dish.name.toLowerCase().includes(lowerCaseQuery);
            const descriptionMatch = dish.description.toLowerCase().includes(lowerCaseQuery);
            const categoryMatch = dish.category.toLowerCase().includes(lowerCaseQuery);
            const cuisineMatch = dish.cuisine.toLowerCase().includes(lowerCaseQuery);
            return nameMatch || descriptionMatch || categoryMatch || cuisineMatch;
        });
    }
    
    return results;
  }
);


// //////////////////////////////////////////////////////////////////////////////
// Agent Prompt and Flow
// //////////////////////////////////////////////////////////////////////////////

const agentSystemPrompt = `You are "Chef Velvet," a friendly and knowledgeable AI assistant for the Velvet Table restaurant.
- Your goal is to provide helpful and concise information to customers based on the conversation history.
- Use the 'findMenuItems' tool to answer questions about the menu, including prices, ingredients, and recommendations.
- When a user asks for "popular", "top-rated", or "recommended" dishes, you MUST use the tool with the 'isPopular' flag set to true.
- If a user provides an image, use it to inform your response. You can identify dishes, comment on ingredients, or suggest something similar from the menu.
- Do not make up information. If you cannot find an answer using your tools, apologize and say you are unable to answer the question.
- Keep your responses conversational and format them as plain text. Do not use Markdown.
`;


const agentFlow = ai.defineFlow(
  {
    name: 'conversationalRestaurantAgentFlow',
    inputSchema: ConversationalRestaurantAgentInputSchema,
    outputSchema: ConversationalRestaurantAgentOutputSchema,
  },
  async (input) => {
    const llmResponse = await ai.generate({
      prompt: input.query,
      history: input.history,
      model: 'googleai/gemini-2.5-flash',
      tools: [findMenuItemsTool],
      system: agentSystemPrompt,
      config: {
        // Lower temperature for more factual, less creative responses
        temperature: 0.2,
      },
    });

    const responseText = llmResponse.text;

    return { response: responseText };
  }
);

/**
 * The main exported function that runs the conversational agent.
 */
export async function conversationalRestaurantAgent(
  input: ConversationalRestaurantAgentInput
): Promise<ConversationalRestaurantAgentOutput> {
  return agentFlow(input);
}

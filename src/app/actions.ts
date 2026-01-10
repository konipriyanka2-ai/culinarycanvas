
'use server';

import { format } from 'date-fns';
import { z } from 'genkit';
import { Part } from '@genkit-ai/google-genai';
import {
  aiPoweredReservationAssistant,
} from '@/ai/flows/ai-powered-reservation-assistant';
import {
  imageBasedRecommendation,
} from '@/ai/flows/image-based-recommendation';
import { conversationalRestaurantAgent, type ConversationalRestaurantAgentInput } from '@/ai/flows/conversational-restaurant-agent';

type ReservationActionState = {
  success: boolean;
  message: string;
};

export async function makeReservationAction(data: {
  name: string;
  date: Date;
  time: string;
  partySize: number;
  specialRequests?: string;
}): Promise<ReservationActionState> {
  try {
    const result = await aiPoweredReservationAssistant({
      name: data.name,
      date: format(data.date, 'yyyy-MM-dd'),
      time: data.time,
      partySize: data.partySize,
      specialRequests: data.specialRequests || 'None',
    });
    return { success: true, message: result.confirmationMessage };
  } catch (error) {
    console.error('Reservation AI Error:', error);
    return {
      success: false,
      message: 'We encountered an issue with our AI assistant. Please try again.',
    };
  }
}

type RecommendationActionState = {
  success: boolean;
  suggestions?: string[];
  error?: string;
};

export async function getRecommendationAction(
  prevState: RecommendationActionState,
  formData: FormData
): Promise<RecommendationActionState> {
  const imageDataUri = formData.get('imageDataUri') as string;

  if (!imageDataUri) {
    return { success: false, error: 'No image data provided.' };
  }

  try {
    const result = await imageBasedRecommendation({ imageDataUri });
    return { success: true, suggestions: result.suggestions };
  } catch (error) {
    console.error('Recommendation AI Error:', error);
    return {
      success: false,
      error: 'Failed to get recommendations. Our AI chef is taking a break.',
    };
  }
}


type ChatActionState = {
  success: boolean;
  response?: string;
  error?: string;
};

// This schema is used internally and should not be exported.
const ConversationalRestaurantAgentInputSchema = z.object({
  history: z.array(z.custom<Part>()).describe('The conversation history.'),
  query: z.string().describe('The latest user query.'),
});

type Message = {
  role: 'user' | 'model';
  text: string;
};

type ChatClientInput = {
  history: Message[];
  imageDataUri?: string;
};

export async function askTheChefAction(
  input: ChatClientInput
): Promise<ChatActionState> {
  try {
    const lastUserMessage = input.history[input.history.length - 1];

    if (!lastUserMessage.text && !input.imageDataUri) {
        return { success: false, error: 'No query provided.' };
    }
    
    // Map the client-side message format to the format expected by the Genkit flow.
    const historyForGenkit: Part[] = input.history.map(m => ({ 
        role: m.role, 
        content: [{ text: m.text }] 
    }));

    // If an image is provided, add it as a media part to the last user message.
    if (input.imageDataUri) {
        const lastPart = historyForGenkit[historyForGenkit.length - 1];
        if (lastPart.role === 'user') {
            lastPart.content.push({ media: { url: input.imageDataUri }});
        }
    }

    const flowInput: ConversationalRestaurantAgentInput = {
      history: historyForGenkit,
      query: lastUserMessage.text || 'Describe the image.',
    };

    const result = await conversationalRestaurantAgent(flowInput);
    return { success: true, response: result.response };
  } catch (error: any) {
    console.error('Ask the Chef AI Error:', error);
    const errorMessage = error.message || 'An unknown error occurred';
    return {
      success: false,
      error: `Our AI chef is busy in the kitchen. Please try again in a moment. (Error: ${errorMessage})`,
    };
  }
}

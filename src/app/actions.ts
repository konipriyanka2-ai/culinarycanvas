
'use server';

import { format } from 'date-fns';
import {
  aiPoweredReservationAssistant,
} from '@/ai/flows/ai-powered-reservation-assistant';
import {
  imageBasedRecommendation,
} from '@/ai/flows/image-based-recommendation';
import { askTheChef, type AskTheChefInput } from '@/ai/flows/ask-the-chef';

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
    // The AI flow expects an object with a `history` property,
    // which is an array of objects with `role` and `text`.
    const flowInput: AskTheChefInput = {
      history: input.history,
      imageDataUri: input.imageDataUri,
    };
    const result = await askTheChef(flowInput);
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

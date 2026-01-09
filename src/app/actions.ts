
'use server';

import { format } from 'date-fns';
import {
  aiPoweredReservationAssistant,
} from '@/ai/flows/ai-powered-reservation-assistant';
import {
  imageBasedRecommendation,
} from '@/ai/flows/image-based-recommendation';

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

'use server';

import { z } from 'zod';

const feedbackSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long.'),
  email: z.string().email('Please enter a valid email address.'),
  rating: z.number().min(1, 'Please provide a rating.').max(5),
  comments: z.string().optional(),
});

type FeedbackData = z.infer<typeof feedbackSchema>;

async function saveFeedbackToDatabase(data: FeedbackData) {
  console.log('Saving feedback to database:', data);
  // In a real app, you would use the Firebase Admin SDK here to save the data.
  // This simulation includes a delay to mimic network latency.
  await new Promise(resolve => setTimeout(resolve, 1000));
}

export async function submitFeedback(data: FeedbackData) {
  // Server-side validation
  const validatedFields = feedbackSchema.safeParse(data);
  if (!validatedFields.success) {
    return { success: false, message: 'Invalid data provided. Please check the form and try again.' };
  }

  try {
    await saveFeedbackToDatabase(validatedFields.data);
    return { success: true, message: 'Thank you for your feedback!' };
  } catch (error) {
    console.error('Failed to save feedback:', error);
    return { success: false, message: 'An unexpected error occurred on the server. Please try again later.' };
  }
}

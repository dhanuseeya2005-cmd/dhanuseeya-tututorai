'use server';

import { z } from 'zod';
import { aiTutorMatch, type AITutorMatchOutput } from '@/ai/flows/ai-tutor-match';

const formSchema = z.object({
  subject: z.string().min(1, 'Subject is required.'),
  learningStyle: z.string().min(1, 'Learning style is required.'),
  additionalRequirements: z.string().optional(),
});

type State = {
  message?: string | null;
  matches?: AITutorMatchOutput | null;
  error?: string | null;
  issues?: string[];
};

export async function getTutorMatches(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = formSchema.safeParse({
    subject: formData.get('subject'),
    learningStyle: formData.get('learningStyle'),
    additionalRequirements: formData.get('additionalRequirements'),
  });

  if (!validatedFields.success) {
    return {
      issues: validatedFields.error.issues.map((issue) => issue.message),
      error: 'Please fill out all required fields.',
    };
  }
  
  try {
    const result = await aiTutorMatch(validatedFields.data);
    if (result.tutorMatches.length === 0) {
      return { message: 'No tutors found matching your criteria. Try broadening your search.' };
    }
    return { matches: result };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while matching tutors. Please try again later.' };
  }
}

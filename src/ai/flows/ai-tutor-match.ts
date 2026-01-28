'use server';
/**
 * @fileOverview An AI-powered tutor matching tool.
 *
 * - aiTutorMatch - A function that suggests optimal tutor matches for students.
 * - AITutorMatchInput - The input type for the aiTutorMatch function.
 * - AITutorMatchOutput - The return type for the aiTutorMatch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AITutorMatchInputSchema = z.object({
  subject: z.string().describe('The subject for which the student needs a tutor.'),
  learningStyle: z
    .string()
    .describe(
      'The preferred learning style of the student (e.g., visual, auditory, kinesthetic).'
    ),
  additionalRequirements: z
    .string()
    .optional()
    .describe('Any additional requirements or preferences the student has.'),
});
export type AITutorMatchInput = z.infer<typeof AITutorMatchInputSchema>;

const AITutorMatchOutputSchema = z.object({
  tutorMatches: z
    .array(
      z.object({
        tutorName: z.string().describe('The name of the tutor.'),
        tutorDescription: z.string().describe('A short description of the tutor.'),
        matchScore: z
          .number()
          .describe('A score indicating how well the tutor matches the student.'),
      })
    )
    .describe('A list of tutor matches, sorted by match score.'),
});
export type AITutorMatchOutput = z.infer<typeof AITutorMatchOutputSchema>;

export async function aiTutorMatch(input: AITutorMatchInput): Promise<AITutorMatchOutput> {
  return aiTutorMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTutorMatchPrompt',
  input: {schema: AITutorMatchInputSchema},
  output: {schema: AITutorMatchOutputSchema},
  prompt: `You are an AI-powered tutor matching tool. You will suggest the best tutor matches for students based on their subject requirements and learning style.

  Subject: {{{subject}}}
  Learning Style: {{{learningStyle}}}
  Additional Requirements: {{{additionalRequirements}}}

  Based on the information above, suggest a list of tutor matches, sorted by match score. Each tutor match should include the tutor's name, a short description, and a match score indicating how well the tutor matches the student.

  Return the tutor matches in the following JSON format:
  {{json AITutorMatchOutputSchema}}`,
});

const aiTutorMatchFlow = ai.defineFlow(
  {
    name: 'aiTutorMatchFlow',
    inputSchema: AITutorMatchInputSchema,
    outputSchema: AITutorMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

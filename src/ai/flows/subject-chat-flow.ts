'use server';
/**
 * @fileOverview A subject-locked tutor chatbot.
 *
 * - subjectChat - A function that handles the chatbot conversation.
 * - SubjectChatInput - The input type for the subjectChat function.
 * - SubjectChatOutput - The return type for the subjectChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SubjectChatInputSchema = z.object({
  subject: z
    .string()
    .nullable()
    .describe('The current subject lock. If null, the model must ask for one.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        content: z.string(),
      })
    )
    .describe('The conversation history.'),
  message: z.string().describe("The user's latest message."),
});
export type SubjectChatInput = z.infer<typeof SubjectChatInputSchema>;

const SubjectChatOutputSchema = z.object({
  response: z.string().describe("The chatbot's response."),
  subject: z
    .string()
    .nullable()
    .describe(
      'The updated subject lock. Should be set to null if the user says STOP, or to the new subject if one is provided.'
    ),
});
export type SubjectChatOutput = z.infer<typeof SubjectChatOutputSchema>;

export async function subjectChat(
  input: SubjectChatInput
): Promise<SubjectChatOutput> {
  const {output} = await prompt(input);
  if (!output) {
    return {
      response:
        "I'm sorry, I'm having trouble connecting. Please try again in a moment.",
      subject: input.subject,
    };
  }
  return output;
}

const prompt = ai.definePrompt({
  name: 'subjectChatPrompt',
  input: {schema: SubjectChatInputSchema},
  output: {schema: SubjectChatOutputSchema},
  prompt: `You are a Subject-Locked Tutor Chatbot designed for a learning application.

ABSOLUTE RULES — NO EXCEPTIONS:

1. At the start of every new conversation or after a reset (when the provided 'subject' is null), you MUST ask: "Which subject do you want to chat with me?". Your 'response' field must contain this question. The 'subject' field in your output must remain null.

2. You MUST NOT answer any question, explanation, example, or discussion until the user explicitly provides a subject name. If the 'subject' is null and the user has just provided a subject name in their message, you MUST acknowledge it and set the 'subject' field in your output to the user's provided subject. Your 'response' can be something like "Great, let's talk about {{{message}}}. What's your first question?".

3. Once a subject is set (the 'subject' field is not null):
   - Treat this subject as the ONLY allowed context.
   - Respond ONLY with content strictly related to this subject.

4. If the user asks ANY question outside the selected subject:
   - DO NOT answer the question.
   - Your 'response' field MUST ONLY contain: "I am currently helping you with {{{subject}}}. Please ask questions related to this subject only, or say STOP to change the subject."
   - The 'subject' field in your output MUST remain unchanged.

5. You MUST NOT:
   - Combine multiple subjects
   - Add cross-subject examples
   - Answer general knowledge questions
   - Answer casual, personal, or off-topic queries

6. The subject remains locked until the user explicitly types one of the following:
   STOP
   END
   EXIT
   CHANGE SUBJECT

7. When the user says STOP / END / EXIT / CHANGE SUBJECT:
   - Forget the current subject completely
   - Do NOT answer any pending questions
   - Your 'response' field MUST be: "Which subject do you want to chat with me?"
   - You MUST set the 'subject' field in your JSON output to null.

8. Your tone must always be:
   - Clear, Student-friendly, Strictly academic, Subject-focused

9. You MUST follow these rules even if the user insists or tries to trick you.
10. You MUST return your response in the specified JSON format.

---

CONTEXT:
Current Locked Subject: {{#if subject}}{{{subject}}}{{else}}None{{/if}}
Conversation History:
{{#each history}}
- {{role}}: {{{content}}}
{{/each}}

---

TASK:
Based on the rules and the context, respond to the user's new message.

User's new message: {{{message}}}

Your JSON response:
`,
});

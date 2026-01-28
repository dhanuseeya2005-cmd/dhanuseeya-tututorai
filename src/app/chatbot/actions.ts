'use server';

import { subjectChat } from '@/ai/flows/subject-chat-flow';

export type ChatbotState = {
  messages: {
    role: 'user' | 'model';
    content: string;
  }[];
  subject: string | null;
  error?: string | null;
};

export async function getChatbotResponse(
  prevState: ChatbotState,
  formData: FormData
): Promise<ChatbotState> {
  const message = formData.get('message') as string;

  if (!message) {
    return { ...prevState, error: 'Message cannot be empty.' };
  }
  
  const userMessage = { role: 'user' as const, content: message };
  const currentMessages = [...prevState.messages, userMessage];

  try {
    const result = await subjectChat({
      message,
      subject: prevState.subject,
      history: prevState.messages,
    });

    const modelMessage = { role: 'model' as const, content: result.response };
    
    return {
      messages: [...currentMessages, modelMessage],
      subject: result.subject,
    };
  } catch (e) {
    console.error(e);
    return {
      ...prevState,
      messages: currentMessages,
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}

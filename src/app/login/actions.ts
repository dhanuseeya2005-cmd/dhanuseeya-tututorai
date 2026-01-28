'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { initializeFirebase } from '@/firebase';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

const formSchema = z.object({
  email: z.string().email('Invalid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

type State = {
  error?: string | null;
  issues?: string[];
};

export async function login(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = formSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      issues: validatedFields.error.issues.map((issue) => issue.message),
      error: 'Please enter a valid email and password.',
    };
  }
  
  const { auth } = initializeFirebase();
  const { email, password } = validatedFields.data;

  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (e: any) {
    return { error: 'Invalid email or password. Please try again.' };
  }

  redirect('/');
}

export async function logout() {
  const { auth } = initializeFirebase();
  await signOut(auth);
  redirect('/');
}

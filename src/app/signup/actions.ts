'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { initializeFirebase } from '@/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const formSchema = z.object({
  displayName: z.string().min(1, 'Display name is required.'),
  email: z.string().email('Invalid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

type State = {
  error?: string | null;
  issues?: string[];
};

export async function signup(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = formSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      issues: validatedFields.error.issues.map((issue) => issue.message),
      error: 'Please fill out all fields correctly.',
    };
  }

  const { auth, firestore } = initializeFirebase();
  const { displayName, email, password } = validatedFields.data;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await updateProfile(user, { displayName });

    const userRef = doc(firestore, 'users', user.uid);
    await setDoc(userRef, {
      id: user.uid,
      displayName,
      email,
    });

  } catch (e: any) {
    let error = 'An unexpected error occurred. Please try again.';
    if (e.code === 'auth/email-already-in-use') {
      error = 'This email is already in use. Please try logging in.';
    }
    return { error };
  }

  redirect('/');
}
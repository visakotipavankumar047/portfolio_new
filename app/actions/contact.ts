'use server';

import { createClient } from '@/lib/supabase/server';

export async function submitContact(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { error: 'Missing required fields' };
  }

  const supabase = await createClient();

  const { error } = await supabase.from('messages').insert([
    { name, email, subject, message }
  ]);

  if (error) {
    console.error('Error submitting contact form:', error);
    return { error: 'Failed to send message. Please try again later.' };
  }

  return { success: true };
}

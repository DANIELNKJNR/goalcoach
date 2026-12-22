import { supabase } from './supabaseClient';

const NOT_CONFIGURED =
  'Supabase is not configured. Check your .env.local file and restart the dev server.';

export async function signUp(email, password) {
  if (!supabase) return { error: NOT_CONFIGURED };

  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return { error: error.message };

  return { error: null, needsConfirmation: !data.session };
}

export async function signIn(email, password) {
  if (!supabase) return { error: NOT_CONFIGURED };

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return { error: error ? error.message : null };
}

export async function signOut() {
  if (supabase) await supabase.auth.signOut();
}
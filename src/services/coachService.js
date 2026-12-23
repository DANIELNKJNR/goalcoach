import { supabase } from './supabaseClient';

// The Edge Function's address (its slug). Supabase assigned it, so it differs
// from the display name "coach". Change this if you ever redeploy under a new slug.
const COACH_FUNCTION = 'dynamic-action';

async function callFunction(body) {
  if (!supabase) return null;

  try {
    const { data, error } = await supabase.functions.invoke(COACH_FUNCTION, {
      body,
    });
    return error ? null : data;
  } catch {
    return null;
  }
}

// Returns { reply, remaining } on success, or { error } where error is
// 'limit' (daily limit reached) or 'unavailable' (anything else).
export async function requestCoachReply({ message, history, today }) {
  const data = await callFunction({ message, history, today });

  if (!data) return { error: 'unavailable' };
  if (data.error) return { error: data.error };

  return { reply: data.reply, remaining: data.remaining };
}

// Returns { plan, remaining } on success, or { error, message?, remaining? }
// where error is 'limit', 'not_found', 'safety' or 'unavailable'.
export async function requestPlan({ goalId, notes, today }) {
  const data = await callFunction({ mode: 'plan', goalId, notes, today });

  if (!data) return { error: 'unavailable' };
  if (data.error) {
    return {
      error: data.error,
      message: data.message,
      remaining: data.remaining,
    };
  }

  return { plan: data.plan, remaining: data.remaining };
}
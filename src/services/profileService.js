import { supabase } from './supabaseClient';

export async function fetchProfile(userId) {
  if (!supabase) return { error: 'Supabase is not configured.' };

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('display_name, coach_style')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) return { error: error.message };

    return {
      error: null,
      profile: data
        ? { name: data.display_name, coachStyle: data.coach_style }
        : null,
    };
  } catch (error) {
    return { error: error.message };
  }
}

export function saveProfile(userId, { name, coachStyle }) {
  return supabase.from('profiles').upsert({
    user_id: userId,
    display_name: name,
    coach_style: coachStyle,
    updated_at: new Date().toISOString(),
  });
}
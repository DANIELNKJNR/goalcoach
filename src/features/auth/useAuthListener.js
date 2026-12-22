import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { supabase } from '../../services/supabaseClient';
import { setSession } from './authSlice';

export function useAuthListener() {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!supabase) {
      dispatch(setSession(null));
      return undefined;
    }

    supabase.auth.getSession().then(({ data }) => {
      dispatch(setSession(data.session?.user ?? null));
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      dispatch(setSession(session?.user ?? null));
    });

    return () => subscription.unsubscribe();
  }, [dispatch]);
}
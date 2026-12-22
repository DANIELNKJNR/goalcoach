import { useSelector } from 'react-redux';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Target } from 'lucide-react';
import Card from '../components/ui/Card';
import AuthForm from '../features/auth/AuthForm';
import { selectAuthStatus } from '../features/auth/authSlice';
import { isSupabaseConfigured } from '../services/supabaseClient';

function AuthPage({ mode }) {
  const status = useSelector(selectAuthStatus);
  const location = useLocation();
  const isSignup = mode === 'signup';

  if (status === 'authenticated') {
    return <Navigate to={location.state?.from?.pathname ?? '/'} replace />;
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-10">
      <div className="mb-8 flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-md bg-accent text-ink">
          <Target size={18} strokeWidth={2.5} aria-hidden="true" />
        </span>
        <span className="text-lg font-extrabold tracking-tight">GoalCoach</span>
      </div>

      <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
        {isSignup ? 'Start executing' : 'Welcome back'}
      </h1>
      <p className="mt-2 mb-6 text-ink-muted">
        {isSignup
          ? 'Create your account and set your first goal.'
          : 'Log in to pick up where you left off.'}
      </p>

      {!isSupabaseConfigured && (
        <Card tone="sunken" className="mb-4 text-sm">
          <p className="font-semibold">Supabase isn't configured yet.</p>
          <p className="mt-1 text-ink-muted">
            Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env.local
            file, then restart the dev server.
          </p>
        </Card>
      )}

      <Card>
        <AuthForm mode={mode} />
      </Card>

      <p className="mt-4 text-sm text-ink-muted">
        {isSignup ? 'Already have an account? ' : 'New to GoalCoach? '}
        <Link
          to={isSignup ? '/login' : '/signup'}
          className="font-semibold text-ink underline"
        >
          {isSignup ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </div>
  );
}

export default AuthPage;
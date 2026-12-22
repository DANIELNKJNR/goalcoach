import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { selectAuthStatus } from './authSlice';

function RequireAuth() {
  const status = useSelector(selectAuthStatus);
  const location = useLocation();

  if (status === 'loading') {
    return (
      <div
        role="status"
        className="grid min-h-screen place-items-center text-ink-muted"
      >
        Loading…
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default RequireAuth;
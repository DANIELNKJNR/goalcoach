import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { selectUser } from '../auth/authSlice';
import { setGoals } from '../goals/goalsSlice';
import { DEFAULT_SETTINGS, setProfile } from '../settings/settingsSlice';
import { setTasks } from '../tasks/tasksSlice';
import { loadCloudData, resetSync, selectSync } from './syncSlice';

function DataGate() {
  const dispatch = useDispatch();
  const userId = useSelector(selectUser)?.id;
  const { status, error } = useSelector(selectSync);

  useEffect(() => {
    if (!userId) return undefined;

    dispatch(loadCloudData(userId));

    return () => {
      dispatch(setGoals([]));
      dispatch(setTasks([]));
      dispatch(setProfile(DEFAULT_SETTINGS));
      dispatch(resetSync());
    };
  }, [userId, dispatch]);

  if (status === 'error') {
    return (
      <div className="grid min-h-screen place-items-center p-6">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-extrabold tracking-tight">
            We couldn't load your data
          </h1>
          <p className="mt-2 mb-4 text-ink-muted">{error}</p>
          <Button onClick={() => dispatch(loadCloudData(userId))}>
            Try again
          </Button>
        </div>
      </div>
    );
  }

  if (status !== 'ready') {
    return (
      <div
        role="status"
        className="grid min-h-screen place-items-center text-ink-muted"
      >
        Loading your data…
      </div>
    );
  }

  return <Outlet />;
}

export default DataGate;
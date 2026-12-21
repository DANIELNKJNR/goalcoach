import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/ui/Button';
import { selectUser } from '../auth/authSlice';
import { errorDismissed, loadCloudData, selectSync } from './syncSlice';

function SyncBanner() {
  const dispatch = useDispatch();
  const userId = useSelector(selectUser)?.id;
  const { error, status } = useSelector(selectSync);

  if (!error || status !== 'ready') return null;

  return (
    <div
      role="alert"
      className="mb-6 flex flex-wrap items-center gap-3 rounded-md border-l-4 border-danger bg-danger-soft px-4 py-3 text-sm"
    >
      <span className="min-w-0 flex-1">
        Some changes may not have been saved ({error}). Reloading from the cloud
        discards anything unsaved.
      </span>
      <Button
        variant="secondary"
        onClick={() => dispatch(loadCloudData(userId))}
      >
        Reload from cloud
      </Button>
      <Button variant="ghost" onClick={() => dispatch(errorDismissed())}>
        Dismiss
      </Button>
    </div>
  );
}

export default SyncBanner;
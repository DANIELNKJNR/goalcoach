import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Upload } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { importLocalData } from '../../services/dataService';
import { clearLegacyData, loadLegacyData } from '../../utils/storage';
import { selectUser } from '../auth/authSlice';
import { selectAllGoals } from '../goals/goalsSlice';
import { selectAllTasks } from '../tasks/tasksSlice';
import { loadCloudData } from './syncSlice';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function LocalDataImport() {
  const dispatch = useDispatch();
  const userId = useSelector(selectUser)?.id;
  const goals = useSelector(selectAllGoals);
  const tasks = useSelector(selectAllTasks);
  const [legacy] = useState(loadLegacyData);
  const [hidden, setHidden] = useState(false);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState('');

  const hasLegacy = legacy.goals.length > 0 || legacy.tasks.length > 0;
  if (hidden || !hasLegacy || goals.length > 0 || tasks.length > 0) {
    return null;
  }

  async function handleImport() {
    setImporting(true);
    setError('');

    const result = await importLocalData(legacy);
    if (result.error) {
      setError(result.error);
      setImporting(false);
      return;
    }

    clearLegacyData();
    await dispatch(loadCloudData(userId, { silent: true }));
    setHidden(true);
  }

  return (
    <Card className="mb-6">
      <h3 className="font-semibold">Import your earlier data?</h3>
      <p className="mt-1 text-sm text-ink-muted">
        We found {plural(legacy.goals.length, 'goal')} and{' '}
        {plural(legacy.tasks.length, 'task')} saved on this device from before
        accounts. Import them into your account so they sync everywhere.
      </p>

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-md bg-danger-soft px-3 py-2 text-sm"
        >
          Import failed: {error}
        </p>
      )}

      <div className="mt-4 flex gap-2">
        <Button icon={Upload} loading={importing} onClick={handleImport}>
          Import
        </Button>
        <Button variant="ghost" onClick={() => setHidden(true)}>
          Not now
        </Button>
      </div>
    </Card>
  );
}

export default LocalDataImport;
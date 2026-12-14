import { useState } from 'react';
import { useStore } from 'react-redux';
import { Download, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { getTodayString } from '../../utils/dates';
import { clearState } from '../../utils/storage';

function DataSection() {
  const store = useStore();
  const [confirming, setConfirming] = useState(false);

  function handleExport() {
    const { goals, tasks, coach, settings } = store.getState();
    const json = JSON.stringify({ goals, tasks, coach, settings }, null, 2);
    const url = URL.createObjectURL(
      new Blob([json], { type: 'application/json' })
    );

    const link = document.createElement('a');
    link.href = url;
    link.download = `goalcoach-backup-${getTodayString()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    clearState();
    window.location.reload();
  }

  return (
    <Card>
      <h3 className="text-lg font-semibold">Your data</h3>
      <p className="mt-1 mb-4 text-sm text-ink-muted">
        Everything is stored in this browser only. Export a backup before
        clearing your browser data or resetting.
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" icon={Download} onClick={handleExport}>
          Export backup
        </Button>

        {confirming ? (
          <>
            <span className="text-sm font-medium">
              Delete all goals, tasks, chat and settings?
            </span>
            <Button variant="ghost" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleReset}>
              Yes, delete everything
            </Button>
          </>
        ) : (
          <Button
            variant="ghost"
            icon={Trash2}
            onClick={() => setConfirming(true)}
          >
            Reset all data
          </Button>
        )}
      </div>
    </Card>
  );
}

export default DataSection;
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Plus } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import TextField from '../../components/ui/TextField';
import { getCompletionStats } from '../tasks/taskUtils';
import MilestoneItem from './MilestoneItem';
import { addMilestone } from './goalsSlice';

function MilestoneSection({ goal }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const milestones = goal.milestones ?? [];
  const stats = getCompletionStats(milestones);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError('Name the milestone.');
      return;
    }

    dispatch(addMilestone({ goalId: goal.id, title }));
    setTitle('');
  }

  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold">Milestones</h3>
        {stats.total > 0 && (
          <span className="rounded-sm bg-surface-sunken px-2 py-0.5 text-xs font-semibold">
            {stats.done} of {stats.total} reached
          </span>
        )}
      </div>

      {milestones.length > 0 ? (
        <ul className="mb-3 flex flex-col gap-2">
          {milestones.map((milestone) => (
            <MilestoneItem
              key={milestone.id}
              goalId={goal.id}
              milestone={milestone}
            />
          ))}
        </ul>
      ) : (
        <p className="mb-3 text-sm text-ink-muted">
          Milestones are checkpoints on the way, like "Design approved" or
          "First 10 users".
        </p>
      )}

      <Card>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField
            label="Add a milestone"
            placeholder="e.g. Homepage design approved"
            value={title}
            error={error}
            maxLength={120}
            onChange={(event) => {
              setTitle(event.target.value);
              setError('');
            }}
          />
          <Button type="submit" icon={Plus} className="self-start">
            Add milestone
          </Button>
        </form>
      </Card>
    </section>
  );
}

export default MilestoneSection;
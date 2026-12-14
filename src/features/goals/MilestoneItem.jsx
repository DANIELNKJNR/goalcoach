import { useDispatch } from 'react-redux';
import { Check, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import { removeMilestone, toggleMilestone } from './goalsSlice';

function MilestoneItem({ goalId, milestone }) {
  const dispatch = useDispatch();

  return (
    <li className="flex items-center gap-3 rounded-md border border-line bg-surface p-3">
      <button
        type="button"
        role="checkbox"
        aria-checked={milestone.completed}
        aria-label={`Mark milestone "${milestone.title}" as ${
          milestone.completed ? 'not reached' : 'reached'
        }`}
        onClick={() =>
          dispatch(toggleMilestone({ goalId, milestoneId: milestone.id }))
        }
        className={`grid size-6 shrink-0 place-items-center rounded-md border-2 border-ink transition-colors ${
          milestone.completed
            ? 'bg-progress'
            : 'bg-surface hover:bg-surface-sunken'
        }`}
      >
        {milestone.completed && (
          <Check size={16} strokeWidth={3} aria-hidden="true" />
        )}
      </button>

      <p
        className={`min-w-0 flex-1 break-words text-sm font-medium ${
          milestone.completed ? 'text-ink-muted line-through' : ''
        }`}
      >
        {milestone.title}
      </p>

      <Button
        variant="ghost"
        icon={Trash2}
        aria-label={`Delete milestone: ${milestone.title}`}
        onClick={() =>
          dispatch(removeMilestone({ goalId, milestoneId: milestone.id }))
        }
      />
    </li>
  );
}

export default MilestoneItem;
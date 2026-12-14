import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Flag, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import ProgressBar from '../../components/ui/ProgressBar';
import { selectAllTasks } from '../tasks/tasksSlice';
import { getCompletionStats } from '../tasks/taskUtils';
import { formatDate } from '../../utils/dates';
import { getDeadlineInfo } from './goalUtils';
import { removeGoal } from './goalsSlice';

function GoalCard({ goal }) {
  const dispatch = useDispatch();
  const tasks = useSelector(selectAllTasks);
  const [confirming, setConfirming] = useState(false);
  const deadline = getDeadlineInfo(goal.targetDate);
  const stats = getCompletionStats(
    tasks.filter((task) => task.goalId === goal.id)
  );
  const milestoneStats = getCompletionStats(goal.milestones ?? []);

  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="break-words text-lg font-semibold leading-snug">
          <Link to={`/goals/${goal.id}`} className="hover:underline">
            {goal.title}
          </Link>
        </h3>
        {goal.description && (
          <p className="mt-1 break-words text-sm text-ink-muted">
            {goal.description}
          </p>
        )}
      </div>

      {(deadline || milestoneStats.total > 0) && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          {deadline && (
            <>
              <span className="inline-flex items-center gap-1.5 text-ink-muted">
                <CalendarDays size={16} aria-hidden="true" />
                {formatDate(goal.targetDate)}
              </span>
              <span
                className={`rounded-sm px-2 py-0.5 text-xs font-semibold ${
                  deadline.overdue
                    ? 'bg-danger-soft text-danger'
                    : 'bg-surface-sunken text-ink'
                }`}
              >
                {deadline.text}
              </span>
            </>
          )}
          {milestoneStats.total > 0 && (
            <span className="inline-flex items-center gap-1.5 text-ink-muted">
              <Flag size={16} aria-hidden="true" />
              {milestoneStats.done} of {milestoneStats.total} milestones
            </span>
          )}
        </div>
      )}

      <div>
        <div className="mb-2 flex justify-between text-xs font-medium text-ink-muted">
          <span>
            {stats.total > 0
              ? `${stats.done} of ${stats.total} tasks done`
              : 'No tasks linked yet'}
          </span>
          <span>{stats.percent}%</span>
        </div>
        <ProgressBar
          value={stats.percent}
          label={`Progress for ${goal.title}`}
        />
      </div>

      <div className="flex items-center justify-end gap-2 border-t border-line pt-3">
        {confirming ? (
          <>
            <span className="mr-auto text-sm font-medium">Delete this goal?</span>
            <Button variant="ghost" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => dispatch(removeGoal(goal.id))}
            >
              Delete
            </Button>
          </>
        ) : (
          <>
            <Link
              to={`/goals/${goal.id}`}
              className="mr-auto inline-flex items-center gap-1 text-sm font-semibold hover:underline"
            >
              Details
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Button
              variant="ghost"
              icon={Trash2}
              onClick={() => setConfirming(true)}
              aria-label={`Delete goal: ${goal.title}`}
            >
              Delete
            </Button>
          </>
        )}
      </div>
    </Card>
  );
}

export default GoalCard;
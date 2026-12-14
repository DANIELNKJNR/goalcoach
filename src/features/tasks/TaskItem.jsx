import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Pencil,
  Target,
  Trash2,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { formatDate, getTodayString } from '../../utils/dates';
import TaskEditForm from './TaskEditForm';
import { removeTask, rescheduleTask, toggleTask } from './tasksSlice';

function TaskItem({ task, goalTitle, overdue = false, showDate = false }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <li className="rounded-md border border-ink bg-surface p-3">
        <TaskEditForm task={task} onDone={() => setEditing(false)} />
      </li>
    );
  }

  return (
    <li className="flex items-start gap-3 rounded-md border border-line bg-surface p-3">
      <button
        type="button"
        role="checkbox"
        aria-checked={task.completed}
        aria-label={`Mark "${task.title}" as ${
          task.completed ? 'not done' : 'done'
        }`}
        onClick={() => dispatch(toggleTask(task.id))}
        className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-2 border-ink transition-colors ${
          task.completed ? 'bg-progress' : 'bg-surface hover:bg-surface-sunken'
        }`}
      >
        {task.completed && <Check size={16} strokeWidth={3} aria-hidden="true" />}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`break-words text-sm font-medium ${
            task.completed ? 'text-ink-muted line-through' : ''
          }`}
        >
          {task.title}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          {goalTitle && (
            <span className="inline-flex items-center gap-1 text-ink-muted">
              <Target size={12} aria-hidden="true" />
              {goalTitle}
            </span>
          )}
          {showDate && !overdue && (
            <span className="inline-flex items-center gap-1 text-ink-muted">
              <CalendarDays size={12} aria-hidden="true" />
              {formatDate(task.date)}
            </span>
          )}
          {overdue && (
            <span className="font-semibold text-danger">
              Was due {formatDate(task.date)}
            </span>
          )}
        </div>

        {overdue && (
          <Button
            variant="secondary"
            icon={ArrowRight}
            className="mt-2 !h-8 !px-3 !text-xs"
            onClick={() =>
              dispatch(
                rescheduleTask({ id: task.id, date: getTodayString() })
              )
            }
          >
            Move to today
          </Button>
        )}
      </div>

      <div className="flex shrink-0 gap-1">
        <Button
          variant="ghost"
          icon={Pencil}
          aria-label={`Edit task: ${task.title}`}
          onClick={() => setEditing(true)}
        />
        <Button
          variant="ghost"
          icon={Trash2}
          aria-label={`Delete task: ${task.title}`}
          onClick={() => dispatch(removeTask(task.id))}
        />
      </div>
    </li>
  );
}

export default TaskItem;
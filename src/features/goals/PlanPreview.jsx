import { useState } from 'react';
import Button from '../../components/ui/Button';
import { formatDate } from '../../utils/dates';

function SelectableRow({ checked, onChange, title, meta }) {
  return (
    <li>
      <label className="flex cursor-pointer items-start gap-3 rounded-md border border-line bg-surface p-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="mt-0.5 size-5 shrink-0 accent-ink"
        />
        <span className="min-w-0">
          <span className="block break-words text-sm font-medium">{title}</span>
          {meta && (
            <span className="block text-xs text-ink-muted">{meta}</span>
          )}
        </span>
      </label>
    </li>
  );
}

function PlanPreview({ plan, remaining, onAdd, onRetry, onDiscard }) {
  const [skippedMilestones, setSkippedMilestones] = useState(() => new Set());
  const [skippedTasks, setSkippedTasks] = useState(() => new Set());

  function toggle(setter, index) {
    setter((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  const milestones = plan.milestones.filter(
    (_, index) => !skippedMilestones.has(index)
  );
  const tasks = plan.tasks.filter((_, index) => !skippedTasks.has(index));
  const total = milestones.length + tasks.length;

  return (
    <div className="flex flex-col gap-5">
      {plan.summary && <p className="font-medium">{plan.summary}</p>}

      {plan.milestones.length > 0 && (
        <section>
          <h4 className="mb-2 text-sm font-semibold">Milestones</h4>
          <ul className="flex flex-col gap-2">
            {plan.milestones.map((milestone, index) => (
              <SelectableRow
                key={`m-${index}`}
                checked={!skippedMilestones.has(index)}
                onChange={() => toggle(setSkippedMilestones, index)}
                title={milestone.title}
              />
            ))}
          </ul>
        </section>
      )}

      {plan.tasks.length > 0 && (
        <section>
          <h4 className="mb-2 text-sm font-semibold">Tasks</h4>
          <ul className="flex flex-col gap-2">
            {plan.tasks.map((task, index) => (
              <SelectableRow
                key={`t-${index}`}
                checked={!skippedTasks.has(index)}
                onChange={() => toggle(setSkippedTasks, index)}
                title={task.title}
                meta={formatDate(task.date)}
              />
            ))}
          </ul>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Button disabled={total === 0} onClick={() => onAdd(milestones, tasks)}>
          Add {total} item{total === 1 ? '' : 's'}
        </Button>
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
        <Button variant="ghost" onClick={onDiscard}>
          Discard
        </Button>
      </div>

      {typeof remaining === 'number' && (
        <p className="text-xs">
          {remaining} AI message{remaining === 1 ? '' : 's'} left today. A new
          plan costs 3.
        </p>
      )}
    </div>
  );
}

export default PlanPreview;
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Sparkles } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import TextField from '../../components/ui/TextField';
import { requestPlan } from '../../services/coachService';
import { getTodayString } from '../../utils/dates';
import { addTask } from '../tasks/tasksSlice';
import PlanPreview from './PlanPreview';
import { addMilestone } from './goalsSlice';

const PLAN_ERRORS = {
  limit:
    "You've used today's AI messages. Planning costs 3, so try again tomorrow.",
  not_found:
    "We couldn't find this goal in your account yet. Give it a moment to finish saving, then try again.",
  unavailable:
    "The AI planner isn't reachable right now. This attempt may have used some of today's AI messages. Please try again in a minute.",
};

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function PlanWithAI({ goal }) {
  const dispatch = useDispatch();
  const [phase, setPhase] = useState('closed');
  const [notes, setNotes] = useState('');
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [remaining, setRemaining] = useState(null);

  async function handleGenerate(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    const result = await requestPlan({
      goalId: goal.id,
      notes,
      today: getTodayString(),
    });

    setLoading(false);
    if (typeof result.remaining === 'number') setRemaining(result.remaining);

    if (result.plan) {
      setPlan(result.plan);
      setPhase('preview');
      return;
    }

    setError(
      result.error === 'safety' && result.message
        ? result.message
        : (PLAN_ERRORS[result.error] ?? PLAN_ERRORS.unavailable)
    );
  }

  function handleAdd(milestones, tasks) {
    milestones.forEach(({ title }) =>
      dispatch(addMilestone({ goalId: goal.id, title }))
    );
    tasks.forEach(({ title, date }) =>
      dispatch(addTask({ title, goalId: goal.id, date }))
    );

    setNotice(
      `Added ${plural(milestones.length, 'milestone')} and ${plural(tasks.length, 'task')}.`
    );
    setPlan(null);
    setNotes('');
    setPhase('closed');
  }

  function handleClose() {
    setPlan(null);
    setError('');
    setPhase('closed');
  }

  if (phase === 'preview' && plan) {
    return (
      <Card tone="ai" className="mb-8">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
          <Sparkles size={18} aria-hidden="true" />
          Your suggested plan
        </h3>
        <PlanPreview
          plan={plan}
          remaining={remaining}
          onAdd={handleAdd}
          onRetry={() => {
            setPlan(null);
            setPhase('input');
          }}
          onDiscard={handleClose}
        />
      </Card>
    );
  }

  if (phase === 'input') {
    return (
      <Card tone="ai" className="mb-8">
        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <Sparkles size={18} aria-hidden="true" />
            Plan with AI
          </h3>

          <TextField
            label="Anything the AI should know? (optional)"
            placeholder="e.g. I can spend one hour on weekdays"
            multiline
            maxLength={300}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />

          {error && (
            <p
              role="alert"
              className="rounded-md bg-danger-soft px-3 py-2 text-sm text-danger"
            >
              {error}
            </p>
          )}

          <div className="flex gap-2">
            <Button type="submit" loading={loading}>
              Generate plan
            </Button>
            <Button variant="ghost" onClick={handleClose} disabled={loading}>
              Cancel
            </Button>
          </div>

          <p className="text-xs">
            Uses 3 of your 20 daily AI messages. Nothing is added until you
            approve it.
          </p>
        </form>
      </Card>
    );
  }

  return (
    <Card tone="ai" className="mb-8">
      <h3 className="flex items-center gap-2 text-lg font-semibold">
        <Sparkles size={18} aria-hidden="true" />
        Plan this goal with AI
      </h3>
      <p className="mt-1 mb-4 max-w-xl text-sm">
        Get suggested milestones for the whole journey and tasks for the next
        two weeks. You review everything before anything is added.
      </p>
      <Button
        onClick={() => {
          setNotice('');
          setPhase('input');
        }}
      >
        Plan with AI
      </Button>
      {notice && (
        <p role="status" className="mt-3 text-sm font-medium">
          {notice}
        </p>
      )}
    </Card>
  );
}

export default PlanWithAI;
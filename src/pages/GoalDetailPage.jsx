import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, ListChecks, Pencil } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import GoalForm from '../features/goals/GoalForm';
import GoalTaskForm from '../features/goals/GoalTaskForm';
import MilestoneSection from '../features/goals/MilestoneSection';
import PlanWithAI from '../features/goals/PlanWithAI';
import { getDeadlineInfo } from '../features/goals/goalUtils';
import { selectAllGoals } from '../features/goals/goalsSlice';
import TaskList from '../features/tasks/TaskList';
import { selectAllTasks } from '../features/tasks/tasksSlice';
import { getCompletionStats } from '../features/tasks/taskUtils';
import { formatDate, getTodayString } from '../utils/dates';

function GoalDetailPage() {
  const { goalId } = useParams();
  const goal = useSelector(selectAllGoals).find((item) => item.id === goalId);
  const tasks = useSelector(selectAllTasks);
  const [editing, setEditing] = useState(false);

  if (!goal) {
    return (
      <>
        <PageHeader title="Goal not found" />
        <p className="text-ink-muted">
          This goal doesn't exist or was deleted.{' '}
          <Link to="/goals" className="font-semibold text-ink underline">
            Back to My Goals
          </Link>
        </p>
      </>
    );
  }

  const today = getTodayString();
  const byDate = (a, b) => a.date.localeCompare(b.date);
  const goalTasks = tasks.filter((task) => task.goalId === goal.id);
  const stats = getCompletionStats(goalTasks);
  const overdue = goalTasks
    .filter((task) => !task.completed && task.date < today)
    .sort(byDate);
  const upcoming = goalTasks
    .filter((task) => !task.completed && task.date >= today)
    .sort(byDate);
  const completed = goalTasks.filter((task) => task.completed).sort(byDate);
  const deadline = getDeadlineInfo(goal.targetDate);

  return (
    <>
      <Link
        to="/goals"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        My Goals
      </Link>

      <PageHeader
        eyebrow="Goal"
        title={goal.title}
        action={
          !editing && (
            <Button
              variant="secondary"
              icon={Pencil}
              onClick={() => setEditing(true)}
            >
              Edit goal
            </Button>
          )
        }
      />

      {editing && <GoalForm goal={goal} onDone={() => setEditing(false)} />}

      <Card className="mb-8">
        {goal.description && (
          <p className="mb-4 break-words">{goal.description}</p>
        )}

        {deadline && (
          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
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
          </div>
        )}

        <div className="mb-2 flex justify-between text-sm font-medium">
          <span>
            {stats.total > 0
              ? `${stats.done} of ${stats.total} tasks done`
              : 'No tasks linked yet'}
          </span>
          <span className="text-ink-muted">{stats.percent}%</span>
        </div>
        <ProgressBar
          value={stats.percent}
          label={`Progress for ${goal.title}`}
        />
      </Card>

      <PlanWithAI goal={goal} />

      <MilestoneSection goal={goal} />

      <GoalTaskForm goalId={goal.id} />

      {goalTasks.length === 0 ? (
        <EmptyState
          icon={ListChecks}
          title="No tasks yet"
          description="Break this goal into small tasks above. Progress fills in as you complete them."
        />
      ) : (
        <>
          {overdue.length > 0 && (
            <section className="mb-8">
              <h3 className="mb-3 text-lg font-semibold text-danger">
                Overdue ({overdue.length})
              </h3>
              <TaskList tasks={overdue} overdue hideGoal />
            </section>
          )}

          {upcoming.length > 0 && (
            <section className="mb-8">
              <h3 className="mb-3 text-lg font-semibold">
                Upcoming ({upcoming.length})
              </h3>
              <TaskList tasks={upcoming} showDate hideGoal />
            </section>
          )}

          {completed.length > 0 && (
            <section>
              <h3 className="mb-3 text-lg font-semibold">
                Completed ({completed.length})
              </h3>
              <TaskList tasks={completed} showDate hideGoal />
            </section>
          )}
        </>
      )}
    </>
  );
}

export default GoalDetailPage;
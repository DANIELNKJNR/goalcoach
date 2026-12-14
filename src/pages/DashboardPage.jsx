import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import { selectAllGoals } from '../features/goals/goalsSlice';
import { getAccountability } from '../features/progress/progressUtils';
import { selectSettings } from '../features/settings/settingsSlice';
import TaskList from '../features/tasks/TaskList';
import { selectAllTasks } from '../features/tasks/tasksSlice';
import { getCompletionStats } from '../features/tasks/taskUtils';
import { getTodayString } from '../utils/dates';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function DashboardPage() {
  const goals = useSelector(selectAllGoals);
  const tasks = useSelector(selectAllTasks);
  const { name } = useSelector(selectSettings);
  const navigate = useNavigate();

  const today = getTodayString();
  const todayTasks = tasks.filter((task) => task.date === today);
  const todayStats = getCompletionStats(todayTasks);
  const openToday = todayTasks.filter((task) => !task.completed);
  const openTotal = tasks.filter((task) => !task.completed).length;
  const accountability = getAccountability(tasks, today);

  return (
    <>
      <PageHeader
        eyebrow={`${getGreeting()}${name ? `, ${name}` : ''}`}
        title="Dashboard"
        subtitle="Where you stand today, and what deserves your attention first."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Goals" value={goals.length} />
        <StatCard label="Open tasks" value={openTotal} />
        <StatCard
          label="Accountability"
          value={accountability ? `${accountability.percent}%` : '—'}
          tone="progress"
        />
      </div>

      <Card className="mt-4">
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-semibold">
            Today's progress
            {todayStats.total > 0 &&
              ` · ${todayStats.done} of ${todayStats.total} done`}
          </span>
          <span className="text-ink-muted">{todayStats.percent}%</span>
        </div>
        <ProgressBar value={todayStats.percent} label="Today's progress" />
      </Card>

      <section className="mt-10">
        <h3 className="mb-3 text-lg font-semibold">Today's priorities</h3>

        {openToday.length > 0 ? (
          <TaskList tasks={openToday} />
        ) : todayTasks.length > 0 ? (
          <EmptyState
            icon={CheckCircle2}
            title="All done for today"
            description="Every task on today's list is checked off. Nicely done."
          />
        ) : (
          <EmptyState
            icon={CalendarCheck}
            title="Nothing planned for today"
            description="Add a few tasks and your priorities will show up here."
          >
            <Button
              icon={CalendarCheck}
              onClick={() => navigate('/planner')}
            >
              Plan your day
            </Button>
          </EmptyState>
        )}
      </section>
    </>
  );
}

export default DashboardPage;
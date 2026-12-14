import { useSelector } from 'react-redux';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import { selectAllGoals } from '../features/goals/goalsSlice';
import AchievementList from '../features/progress/AchievementList';
import WeekChart from '../features/progress/WeekChart';
import { getProgressStats } from '../features/progress/progressUtils';
import { selectAllTasks } from '../features/tasks/tasksSlice';
import { getTodayString } from '../utils/dates';

function getAccountabilityMessage(accountability) {
  if (!accountability) {
    return 'Schedule a few tasks and your score starts counting.';
  }

  const summary = `${accountability.done} of ${accountability.total} tasks completed.`;

  if (accountability.percent >= 80) return `${summary} Strong week. Keep the rhythm.`;
  if (accountability.percent >= 50) return `${summary} Solid base. A few more check-offs and you're there.`;
  return `${summary} Rough patch? Pick one small task today and start from there.`;
}

function ProgressPage() {
  const goals = useSelector(selectAllGoals);
  const tasks = useSelector(selectAllTasks);
  const stats = getProgressStats(goals, tasks, getTodayString());
  const { accountability } = stats;

  return (
    <>
      <PageHeader
        title="Progress"
        subtitle="Consistency, achievements and how your goals are moving."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Day streak" value={stats.currentStreak} tone="progress" />
        <StatCard label="Best streak" value={stats.longestStreak} />
        <StatCard label="Tasks done" value={stats.totalCompleted} />
        <StatCard label="Goals completed" value={stats.goalsCompleted} />
      </div>

      <Card className="mt-4">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h3 className="font-semibold">Accountability · last 7 days</h3>
          <span className="text-2xl font-extrabold tracking-tight">
            {accountability ? `${accountability.percent}%` : '—'}
          </span>
        </div>
        <ProgressBar
          value={accountability ? accountability.percent : 0}
          label="Accountability score"
        />
        <p className="mt-3 text-sm">{getAccountabilityMessage(accountability)}</p>
        <p className="mt-1 text-xs text-ink-muted">
          The share of tasks scheduled in the last 7 days that you've completed.
        </p>
      </Card>

      <section className="mt-10">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">Last 7 days</h3>
          <span className="rounded-sm bg-surface-sunken px-2 py-0.5 text-xs font-semibold">
            {stats.activeDays} of 7 active days
          </span>
        </div>
        <Card>
          <WeekChart days={stats.week} />
        </Card>
      </section>

      <section className="mt-10">
        <h3 className="mb-3 text-lg font-semibold">Achievements</h3>
        <AchievementList achievements={stats.achievements} />
      </section>
    </>
  );
}

export default ProgressPage;
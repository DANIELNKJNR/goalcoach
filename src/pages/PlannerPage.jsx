import { useState } from 'react';
import { useSelector } from 'react-redux';
import { CalendarCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Card from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import DateSwitcher from '../features/tasks/DateSwitcher';
import TaskForm from '../features/tasks/TaskForm';
import TaskList from '../features/tasks/TaskList';
import { selectAllTasks } from '../features/tasks/tasksSlice';
import { getCompletionStats } from '../features/tasks/taskUtils';
import { getTodayString } from '../utils/dates';

function PlannerPage() {
  const tasks = useSelector(selectAllTasks);
  const today = getTodayString();
  const [date, setDate] = useState(today);

  const dayTasks = tasks
    .filter((task) => task.date === date)
    .sort((a, b) => Number(a.completed) - Number(b.completed));
  const overdueTasks =
    date === today
      ? tasks.filter((task) => !task.completed && task.date < today)
      : [];
  const stats = getCompletionStats(dayTasks);

  return (
    <>
      <PageHeader
        title="Daily Planner"
        subtitle="Today's tasks, deadlines and what's already done."
      />

      <DateSwitcher date={date} onChange={setDate} />

      {stats.total > 0 && (
        <Card className="mb-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-semibold">
              {stats.done} of {stats.total} done
            </span>
            <span className="text-ink-muted">{stats.percent}%</span>
          </div>
          <ProgressBar value={stats.percent} label="Progress for this day" />
        </Card>
      )}

      <TaskForm date={date} />

      {overdueTasks.length > 0 && (
        <section className="mb-8">
          <h3 className="mb-3 text-lg font-semibold text-danger">
            Overdue ({overdueTasks.length})
          </h3>
          <TaskList tasks={overdueTasks} overdue />
        </section>
      )}

      {dayTasks.length > 0 ? (
        <TaskList tasks={dayTasks} />
      ) : (
        <EmptyState
          icon={CalendarCheck}
          title="A clear day ahead"
          description="Nothing planned for this day yet. Add a task above."
        />
      )}
    </>
  );
}

export default PlannerPage;
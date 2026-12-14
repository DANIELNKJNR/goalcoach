import { useSelector } from 'react-redux';
import Card from '../../components/ui/Card';
import ProgressBar from '../../components/ui/ProgressBar';
import { getTodayString } from '../../utils/dates';
import { selectAllGoals } from '../goals/goalsSlice';
import { selectAllTasks } from '../tasks/tasksSlice';
import { buildCoachContext } from './coachReplies';

function Figure({ label, value, alert = false }) {
  return (
    <div>
      <p className="text-xs font-medium">{label}</p>
      <p
        className={`mt-1 text-2xl font-extrabold tracking-tight ${
          alert ? 'text-danger' : ''
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function CheckInCard() {
  const goals = useSelector(selectAllGoals);
  const tasks = useSelector(selectAllTasks);
  const ctx = buildCoachContext(goals, tasks, getTodayString());
  const percent =
    ctx.todayTotal === 0 ? 0 : Math.round((ctx.todayDone / ctx.todayTotal) * 100);

  return (
    <Card tone="ai">
      <p className="text-xs font-semibold uppercase tracking-widest">
        Today's check-in
      </p>
      <div className="mt-3 grid grid-cols-3 gap-4">
        <Figure label="Done today" value={`${ctx.todayDone}/${ctx.todayTotal}`} />
        <Figure label="Day streak" value={ctx.streak} />
        <Figure
          label="Overdue"
          value={ctx.overdue.length}
          alert={ctx.overdue.length > 0}
        />
      </div>
      <div className="mt-4">
        <ProgressBar value={percent} label="Today's progress" />
      </div>
    </Card>
  );
}

export default CheckInCard;
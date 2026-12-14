import { useSelector } from 'react-redux';
import { selectAllGoals } from '../goals/goalsSlice';
import TaskItem from './TaskItem';

function TaskList({
  tasks,
  overdue = false,
  showDate = false,
  hideGoal = false,
}) {
  const goals = useSelector(selectAllGoals);
  const titleById = Object.fromEntries(
    goals.map((goal) => [goal.id, goal.title])
  );

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          goalTitle={!hideGoal && task.goalId ? titleById[task.goalId] : null}
          overdue={overdue}
          showDate={showDate}
        />
      ))}
    </ul>
  );
}

export default TaskList;
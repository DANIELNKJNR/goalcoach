import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import SelectField from '../../components/ui/SelectField';
import TextField from '../../components/ui/TextField';
import { selectAllGoals } from '../goals/goalsSlice';
import { addTask } from './tasksSlice';

function TaskForm({ date }) {
  const dispatch = useDispatch();
  const goals = useSelector(selectAllGoals);
  const [title, setTitle] = useState('');
  const [goalId, setGoalId] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError('Write what you need to do.');
      return;
    }

    dispatch(addTask({ title, goalId, date }));
    setTitle('');
  }

  return (
    <Card className="mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <TextField
          label="Add a task"
          placeholder="e.g. Draft the homepage layout"
          value={title}
          error={error}
          onChange={(event) => {
            setTitle(event.target.value);
            setError('');
          }}
        />

        {goals.length > 0 && (
          <SelectField
            label="Linked goal (optional)"
            value={goalId}
            onChange={(event) => setGoalId(event.target.value)}
          >
            <option value="">No goal</option>
            {goals.map((goal) => (
              <option key={goal.id} value={goal.id}>
                {goal.title}
              </option>
            ))}
          </SelectField>
        )}

        <Button type="submit" icon={Plus} className="self-start">
          Add task
        </Button>
      </form>
    </Card>
  );
}

export default TaskForm;
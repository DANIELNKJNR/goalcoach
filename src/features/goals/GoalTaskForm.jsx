import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Plus } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import TextField from '../../components/ui/TextField';
import { addTask } from '../tasks/tasksSlice';
import { getTodayString } from '../../utils/dates';

function GoalTaskForm({ goalId }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(getTodayString());
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError('Write what you need to do.');
      return;
    }

    dispatch(addTask({ title, goalId, date: date || getTodayString() }));
    setTitle('');
  }

  return (
    <Card className="mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold">Add a task to this goal</h3>

        <TextField
          label="Task"
          placeholder="e.g. Draft the homepage layout"
          value={title}
          error={error}
          onChange={(event) => {
            setTitle(event.target.value);
            setError('');
          }}
        />

        <TextField
          label="Scheduled for"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />

        <Button type="submit" icon={Plus} className="self-start">
          Add task
        </Button>
      </form>
    </Card>
  );
}

export default GoalTaskForm;
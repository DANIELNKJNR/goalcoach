import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/ui/Button';
import SelectField from '../../components/ui/SelectField';
import TextField from '../../components/ui/TextField';
import { selectAllGoals } from '../goals/goalsSlice';
import { updateTask } from './tasksSlice';

function TaskEditForm({ task, onDone }) {
  const dispatch = useDispatch();
  const goals = useSelector(selectAllGoals);
  const [title, setTitle] = useState(task.title);
  const [date, setDate] = useState(task.date);
  const [goalId, setGoalId] = useState(task.goalId ?? '');
  const [titleError, setTitleError] = useState('');
  const [dateError, setDateError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const missingTitle = !title.trim();
    const missingDate = !date;
    setTitleError(missingTitle ? 'Write what you need to do.' : '');
    setDateError(missingDate ? 'Pick a date.' : '');
    if (missingTitle || missingDate) return;

    dispatch(updateTask({ id: task.id, title, date, goalId }));
    onDone();
  }

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(event) => event.key === 'Escape' && onDone()}
      className="flex flex-col gap-3"
    >
      <TextField
        label="Task"
        value={title}
        error={titleError}
        onChange={(event) => {
          setTitle(event.target.value);
          setTitleError('');
        }}
        autoFocus
      />

      <TextField
        label="Scheduled for"
        type="date"
        value={date}
        error={dateError}
        onChange={(event) => {
          setDate(event.target.value);
          setDateError('');
        }}
      />

      {goals.length > 0 && (
        <SelectField
          label="Linked goal"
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

      <div className="flex gap-2">
        <Button type="submit">Save changes</Button>
        <Button variant="ghost" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default TaskEditForm;
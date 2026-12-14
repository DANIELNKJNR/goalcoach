import { useState } from 'react';
import { useDispatch } from 'react-redux';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import TextField from '../../components/ui/TextField';
import { getTodayString } from '../../utils/dates';
import { addGoal, updateGoal } from './goalsSlice';

function GoalForm({ goal, onDone }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(goal);
  const [title, setTitle] = useState(goal?.title ?? '');
  const [description, setDescription] = useState(goal?.description ?? '');
  const [targetDate, setTargetDate] = useState(goal?.targetDate ?? '');
  const [titleError, setTitleError] = useState('');

  const today = getTodayString();
  const minDate =
    goal?.targetDate && goal.targetDate < today ? goal.targetDate : today;

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setTitleError('Give your goal a title.');
      return;
    }

    if (isEditing) {
      dispatch(updateGoal({ id: goal.id, title, description, targetDate }));
    } else {
      dispatch(addGoal({ title, description, targetDate }));
    }
    onDone();
  }

  return (
    <Card className="mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold">
          {isEditing ? 'Edit goal' : 'New goal'}
        </h3>

        <TextField
          label="What do you want to achieve?"
          placeholder="e.g. Launch my portfolio website"
          value={title}
          error={titleError}
          onChange={(event) => {
            setTitle(event.target.value);
            setTitleError('');
          }}
          autoFocus
        />

        <TextField
          label="Why does it matter? (optional)"
          placeholder="A line or two about what success looks like"
          multiline
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <TextField
          label="Target date (optional)"
          type="date"
          min={minDate}
          value={targetDate}
          onChange={(event) => setTargetDate(event.target.value)}
        />

        <div className="flex gap-2">
          <Button type="submit">{isEditing ? 'Save changes' : 'Save goal'}</Button>
          <Button variant="ghost" onClick={onDone}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default GoalForm;
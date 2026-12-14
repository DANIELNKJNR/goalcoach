import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Plus, Target } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import GoalForm from '../features/goals/GoalForm';
import GoalList from '../features/goals/GoalList';
import { selectAllGoals } from '../features/goals/goalsSlice';

function GoalsPage() {
  const goals = useSelector(selectAllGoals);
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <PageHeader
        title="My Goals"
        subtitle="The things you're working toward, broken into milestones."
        action={
          !showForm && (
            <Button icon={Plus} onClick={() => setShowForm(true)}>
              New goal
            </Button>
          )
        }
      />

      {showForm && <GoalForm onDone={() => setShowForm(false)} />}

      {goals.length > 0 ? (
        <GoalList goals={goals} />
      ) : (
        !showForm && (
          <EmptyState
            icon={Target}
            title="No goals yet"
            description="Start with one goal you genuinely want to hit. You can add more later."
          >
            <Button icon={Plus} onClick={() => setShowForm(true)}>
              Create a goal
            </Button>
          </EmptyState>
        )
      )}
    </>
  );
}

export default GoalsPage;
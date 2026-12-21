import { createSlice } from '@reduxjs/toolkit';
import { createId } from '../../utils/createId';

const initialState = {
  items: [],
};

function findGoal(state, goalId) {
  return state.items.find((goal) => goal.id === goalId);
}

const goalsSlice = createSlice({
  name: 'goals',
  initialState,
  reducers: {
    setGoals(state, action) {
      state.items = action.payload;
    },
    addGoal: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare({ title, description, targetDate }) {
        return {
          payload: {
            id: createId(),
            title: title.trim(),
            description: description.trim(),
            targetDate: targetDate || null,
            status: 'active',
            milestones: [],
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    updateGoal(state, action) {
      const { id, title, description, targetDate } = action.payload;
      const goal = findGoal(state, id);
      if (!goal) return;

      goal.title = title.trim();
      goal.description = description.trim();
      goal.targetDate = targetDate || null;
    },
    removeGoal(state, action) {
      state.items = state.items.filter((goal) => goal.id !== action.payload);
    },
    addMilestone: {
      reducer(state, action) {
        const { goalId, milestone } = action.payload;
        const goal = findGoal(state, goalId);
        if (!goal) return;

        if (!goal.milestones) goal.milestones = [];
        goal.milestones.push(milestone);
      },
      prepare({ goalId, title }) {
        return {
          payload: {
            goalId,
            milestone: { id: createId(), title: title.trim(), completed: false },
          },
        };
      },
    },
    toggleMilestone(state, action) {
      const { goalId, milestoneId } = action.payload;
      const milestone = findGoal(state, goalId)?.milestones?.find(
        (item) => item.id === milestoneId
      );
      if (milestone) milestone.completed = !milestone.completed;
    },
    removeMilestone(state, action) {
      const { goalId, milestoneId } = action.payload;
      const goal = findGoal(state, goalId);
      if (goal?.milestones) {
        goal.milestones = goal.milestones.filter(
          (item) => item.id !== milestoneId
        );
      }
    },
  },
});

export const {
  setGoals,
  addGoal,
  updateGoal,
  removeGoal,
  addMilestone,
  toggleMilestone,
  removeMilestone,
} = goalsSlice.actions;

export const selectAllGoals = (state) => state.goals.items;

export default goalsSlice.reducer;
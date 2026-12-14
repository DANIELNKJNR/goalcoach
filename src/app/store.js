import { configureStore } from '@reduxjs/toolkit';
import coachReducer from '../features/coach/coachSlice';
import goalsReducer from '../features/goals/goalsSlice';
import settingsReducer from '../features/settings/settingsSlice';
import tasksReducer from '../features/tasks/tasksSlice';
import { loadState, saveState } from '../utils/storage';

export const store = configureStore({
  reducer: {
    goals: goalsReducer,
    tasks: tasksReducer,
    coach: coachReducer,
    settings: settingsReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  const { goals, tasks, coach, settings } = store.getState();
  saveState({ goals, tasks, coach, settings });
});
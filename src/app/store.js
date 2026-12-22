import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import coachReducer from '../features/coach/coachSlice';
import goalsReducer from '../features/goals/goalsSlice';
import settingsReducer from '../features/settings/settingsSlice';
import '../features/sync/profileSync';
import { syncListener } from '../features/sync/syncListeners';
import syncReducer from '../features/sync/syncSlice';
import tasksReducer from '../features/tasks/tasksSlice';
import { loadState, saveState } from '../utils/storage';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    goals: goalsReducer,
    tasks: tasksReducer,
    coach: coachReducer,
    settings: settingsReducer,
    sync: syncReducer,
  },
  preloadedState: loadState(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(syncListener.middleware),
});

let saved = {
  coach: store.getState().coach,
  settings: store.getState().settings,
};

store.subscribe(() => {
  const { coach, settings } = store.getState();
  if (coach === saved.coach && settings === saved.settings) return;

  saved = { coach, settings };
  saveState({ coach, settings });
});
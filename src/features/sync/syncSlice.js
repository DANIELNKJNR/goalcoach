import { createSlice } from '@reduxjs/toolkit';
import { fetchAll } from '../../services/dataService';
import { fetchProfile } from '../../services/profileService';
import { setGoals } from '../goals/goalsSlice';
import { DEFAULT_SETTINGS, setProfile } from '../settings/settingsSlice';
import { setTasks } from '../tasks/tasksSlice';

const initialState = {
  status: 'idle',
  error: '',
};

const syncSlice = createSlice({
  name: 'sync',
  initialState,
  reducers: {
    loadStarted(state) {
      state.status = 'loading';
      state.error = '';
    },
    loadSucceeded(state) {
      state.status = 'ready';
      state.error = '';
    },
    loadFailed(state, action) {
      state.status = 'error';
      state.error = action.payload;
    },
    writeFailed(state, action) {
      state.error = action.payload;
    },
    errorDismissed(state) {
      state.error = '';
    },
    resetSync() {
      return initialState;
    },
  },
});

export const {
  loadStarted,
  loadSucceeded,
  loadFailed,
  writeFailed,
  errorDismissed,
  resetSync,
} = syncSlice.actions;

export const selectSync = (state) => state.sync;

// silent = refresh in the background without showing the loading screen.
export const loadCloudData =
  (userId, { silent = false } = {}) =>
  async (dispatch, getState) => {
    if (!silent) dispatch(loadStarted());

    const [data, profile] = await Promise.all([
      fetchAll(),
      fetchProfile(userId),
    ]);

    // The user logged out or switched accounts while we were waiting.
    if (getState().auth.user?.id !== userId) return;

    const error = data.error || profile.error;
    if (error) {
      dispatch(silent ? writeFailed(error) : loadFailed(error));
      return;
    }

    dispatch(setGoals(data.goals));
    dispatch(setTasks(data.tasks));
    dispatch(setProfile(profile.profile ?? DEFAULT_SETTINGS));
    dispatch(loadSucceeded());
  };

export default syncSlice.reducer;
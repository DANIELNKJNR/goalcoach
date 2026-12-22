import { createSlice } from '@reduxjs/toolkit';

export const COACH_STYLES = ['gentle', 'balanced', 'strict'];

export const DEFAULT_SETTINGS = {
  name: '',
  coachStyle: 'balanced',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState: DEFAULT_SETTINGS,
  reducers: {
    setProfile(state, action) {
      const { name, coachStyle } = action.payload;
      state.name = typeof name === 'string' ? name.slice(0, 40) : '';
      state.coachStyle = COACH_STYLES.includes(coachStyle)
        ? coachStyle
        : 'balanced';
    },
    setName(state, action) {
      state.name = action.payload.trim().slice(0, 40);
    },
    setCoachStyle(state, action) {
      if (COACH_STYLES.includes(action.payload)) {
        state.coachStyle = action.payload;
      }
    },
  },
});

export const { setProfile, setName, setCoachStyle } = settingsSlice.actions;

export const selectSettings = (state) => state.settings;

export default settingsSlice.reducer;
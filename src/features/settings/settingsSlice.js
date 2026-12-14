import { createSlice } from '@reduxjs/toolkit';

export const COACH_STYLES = ['gentle', 'balanced', 'strict'];

const initialState = {
  name: '',
  coachStyle: 'balanced',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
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

export const { setName, setCoachStyle } = settingsSlice.actions;

export const selectSettings = (state) => state.settings;

export default settingsSlice.reducer;
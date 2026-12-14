import { createSlice } from '@reduxjs/toolkit';
import { createId } from '../../utils/createId';

const MAX_MESSAGES = 100;

const coachSlice = createSlice({
  name: 'coach',
  initialState: { messages: [] },
  reducers: {
    addMessage: {
      reducer(state, action) {
        state.messages.push(action.payload);
        if (state.messages.length > MAX_MESSAGES) {
          state.messages = state.messages.slice(-MAX_MESSAGES);
        }
      },
      prepare({ role, text }) {
        return {
          payload: {
            id: createId(),
            role,
            text,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    clearMessages(state) {
      state.messages = [];
    },
  },
});

export const { addMessage, clearMessages } = coachSlice.actions;

export const selectMessages = (state) => state.coach.messages;

export default coachSlice.reducer;
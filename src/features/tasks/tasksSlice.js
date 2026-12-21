import { createSlice } from '@reduxjs/toolkit';
import { createId } from '../../utils/createId';
import { getTodayString } from '../../utils/dates';
import { removeGoal } from '../goals/goalsSlice';

const initialState = {
  items: [],
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setTasks(state, action) {
      state.items = action.payload;
    },
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare({ title, goalId, date }) {
        return {
          payload: {
            id: createId(),
            title: title.trim(),
            goalId: goalId || null,
            date,
            completed: false,
            completedAt: null,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    updateTask(state, action) {
      const { id, title, date, goalId } = action.payload;
      const task = state.items.find((item) => item.id === id);
      if (!task) return;

      task.title = title.trim();
      task.date = date;
      task.goalId = goalId || null;
    },
    toggleTask: {
      reducer(state, action) {
        const { id, completedOn } = action.payload;
        const task = state.items.find((item) => item.id === id);
        if (!task) return;

        task.completed = !task.completed;
        task.completedAt = task.completed ? completedOn : null;
      },
      prepare(id) {
        return { payload: { id, completedOn: getTodayString() } };
      },
    },
    rescheduleTask(state, action) {
      const { id, date } = action.payload;
      const task = state.items.find((item) => item.id === id);
      if (task) task.date = date;
    },
    removeTask(state, action) {
      state.items = state.items.filter((task) => task.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(removeGoal, (state, action) => {
      state.items.forEach((task) => {
        if (task.goalId === action.payload) task.goalId = null;
      });
    });
  },
});

export const {
  setTasks,
  addTask,
  updateTask,
  toggleTask,
  rescheduleTask,
  removeTask,
} = tasksSlice.actions;

export const selectAllTasks = (state) => state.tasks.items;

export default tasksSlice.reducer;
import { createListenerMiddleware } from '@reduxjs/toolkit';
import { supabase } from '../../services/supabaseClient';
import {
  addGoal,
  addMilestone,
  removeGoal,
  removeMilestone,
  toggleMilestone,
  updateGoal,
} from '../goals/goalsSlice';
import {
  addTask,
  removeTask,
  rescheduleTask,
  toggleTask,
  updateTask,
} from '../tasks/tasksSlice';
import { writeFailed } from './syncSlice';

export const syncListener = createListenerMiddleware();

let queue = Promise.resolve();
function enqueue(task) {
  const run = queue.then(task);
  queue = run.catch(() => {});
  return run;
}

export function onAction(actionCreator, buildRequest) {
  syncListener.startListening({
    actionCreator,
    effect: async (action, api) => {
      if (!supabase || api.getState().auth.status !== 'authenticated') return;

      try {
        const result = await enqueue(async () => {
          const request = buildRequest(action, api.getState());
          return request ? await request : null;
        });

        if (result?.error) api.dispatch(writeFailed(result.error.message));
      } catch (error) {
        api.dispatch(writeFailed(error.message));
      }
    },
  });
}

const findGoal = (state, id) => state.goals.items.find((g) => g.id === id);
const findTask = (state, id) => state.tasks.items.find((t) => t.id === id);

// Goals
onAction(addGoal, ({ payload: goal }) =>
  supabase.from('goals').insert({
    id: goal.id,
    title: goal.title,
    description: goal.description,
    target_date: goal.targetDate,
    status: goal.status,
    created_at: goal.createdAt,
  })
);

onAction(updateGoal, ({ payload }, state) => {
  const goal = findGoal(state, payload.id);
  if (!goal) return null;

  return supabase
    .from('goals')
    .update({
      title: goal.title,
      description: goal.description,
      target_date: goal.targetDate,
    })
    .eq('id', goal.id);
});

onAction(removeGoal, ({ payload }) =>
  supabase.from('goals').delete().eq('id', payload)
);

// Milestones
onAction(addMilestone, ({ payload }) =>
  supabase.from('milestones').insert({
    id: payload.milestone.id,
    goal_id: payload.goalId,
    title: payload.milestone.title,
    completed: payload.milestone.completed,
  })
);

onAction(toggleMilestone, ({ payload }, state) => {
  const milestone = findGoal(state, payload.goalId)?.milestones?.find(
    (item) => item.id === payload.milestoneId
  );
  if (!milestone) return null;

  return supabase
    .from('milestones')
    .update({ completed: milestone.completed })
    .eq('id', milestone.id);
});

onAction(removeMilestone, ({ payload }) =>
  supabase.from('milestones').delete().eq('id', payload.milestoneId)
);

// Tasks
onAction(addTask, ({ payload: task }) =>
  supabase.from('tasks').insert({
    id: task.id,
    goal_id: task.goalId,
    title: task.title,
    scheduled_date: task.date,
    completed: task.completed,
    completed_on: task.completedAt,
    created_at: task.createdAt,
  })
);

onAction(updateTask, ({ payload }, state) => {
  const task = findTask(state, payload.id);
  if (!task) return null;

  return supabase
    .from('tasks')
    .update({
      title: task.title,
      scheduled_date: task.date,
      goal_id: task.goalId,
    })
    .eq('id', task.id);
});

onAction(toggleTask, ({ payload }, state) => {
  const task = findTask(state, payload.id);
  if (!task) return null;

  return supabase
    .from('tasks')
    .update({ completed: task.completed, completed_on: task.completedAt })
    .eq('id', task.id);
});

onAction(rescheduleTask, ({ payload }) =>
  supabase
    .from('tasks')
    .update({ scheduled_date: payload.date })
    .eq('id', payload.id)
);

onAction(removeTask, ({ payload }) =>
  supabase.from('tasks').delete().eq('id', payload)
);
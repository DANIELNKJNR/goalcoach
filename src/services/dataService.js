import { createId } from '../utils/createId';
import { supabase } from './supabaseClient';

const NOT_CONFIGURED = 'Supabase is not configured.';
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export async function fetchAll() {
  if (!supabase) return { error: NOT_CONFIGURED };

  try {
    const [goalsRes, milestonesRes, tasksRes] = await Promise.all([
      supabase.from('goals').select('*').order('created_at', { ascending: false }),
      supabase.from('milestones').select('*').order('created_at', { ascending: true }),
      supabase.from('tasks').select('*').order('created_at', { ascending: true }),
    ]);

    const failed = goalsRes.error || milestonesRes.error || tasksRes.error;
    if (failed) return { error: failed.message };

    const milestonesByGoal = {};
    milestonesRes.data.forEach((row) => {
      if (!milestonesByGoal[row.goal_id]) milestonesByGoal[row.goal_id] = [];
      milestonesByGoal[row.goal_id].push({
        id: row.id,
        title: row.title,
        completed: row.completed,
      });
    });

    return {
      error: null,
      goals: goalsRes.data.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description,
        targetDate: row.target_date,
        status: row.status,
        milestones: milestonesByGoal[row.id] ?? [],
        createdAt: row.created_at,
      })),
      tasks: tasksRes.data.map((row) => ({
        id: row.id,
        title: row.title,
        goalId: row.goal_id,
        date: row.scheduled_date,
        completed: row.completed,
        completedAt: row.completed_on,
        createdAt: row.created_at,
      })),
    };
  } catch (error) {
    return { error: error.message };
  }
}

let tick = 0;
function timestamp(value) {
  if (typeof value === 'string' && !Number.isNaN(Date.parse(value))) {
    return value;
  }
  tick += 1;
  return new Date(Date.now() + tick).toISOString();
}

const clip = (text) => String(text ?? '').trim().slice(0, 200);
const validDate = (value) =>
  typeof value === 'string' && DATE_PATTERN.test(value) ? value : null;

async function rollback(goalIds, taskIds) {
  if (taskIds.length) await supabase.from('tasks').delete().in('id', taskIds);
  if (goalIds.length) await supabase.from('goals').delete().in('id', goalIds);
}

export async function importLocalData({ goals, tasks }) {
  if (!supabase) return { error: NOT_CONFIGURED };

  const newGoalIds = new Map();
  const goalRows = [];
  const milestoneRows = [];

  goals.forEach((goal) => {
    const title = clip(goal.title);
    if (!title) return;

    const id = createId();
    newGoalIds.set(goal.id, id);
    goalRows.push({
      id,
      title,
      description: String(goal.description ?? ''),
      target_date: validDate(goal.targetDate),
      status: 'active',
      created_at: timestamp(goal.createdAt),
    });

    (goal.milestones ?? []).forEach((milestone) => {
      const milestoneTitle = clip(milestone.title);
      if (!milestoneTitle) return;

      milestoneRows.push({
        id: createId(),
        goal_id: id,
        title: milestoneTitle,
        completed: Boolean(milestone.completed),
        created_at: timestamp(null),
      });
    });
  });

  const taskRows = tasks.flatMap((task) => {
    const title = clip(task.title);
    const date = validDate(task.date);
    if (!title || !date) return [];

    return [
      {
        id: createId(),
        goal_id: newGoalIds.get(task.goalId) ?? null,
        title,
        scheduled_date: date,
        completed: Boolean(task.completed),
        completed_on: validDate(task.completedAt),
        created_at: timestamp(task.createdAt),
      },
    ];
  });

  const goalIds = goalRows.map((row) => row.id);
  const taskIds = taskRows.map((row) => row.id);

  try {
    const steps = [
      ['goals', goalRows],
      ['milestones', milestoneRows],
      ['tasks', taskRows],
    ];

    for (const [table, rows] of steps) {
      if (rows.length === 0) continue;

      const { error } = await supabase.from(table).insert(rows);
      if (error) {
        await rollback(goalIds, taskIds);
        return { error: error.message };
      }
    }
    return { error: null };
  } catch (error) {
    await rollback(goalIds, taskIds);
    return { error: error.message };
  }
}
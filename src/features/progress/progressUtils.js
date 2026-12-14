import { formatWeekdayShort, shiftDate } from '../../utils/dates';
import { getCompletionStats } from '../tasks/taskUtils';

function getCompletionDate(task) {
  if (!task.completed) return null;
  return task.completedAt || task.date;
}

function countCompletionsByDate(tasks) {
  const counts = {};
  tasks.forEach((task) => {
    const date = getCompletionDate(task);
    if (date) counts[date] = (counts[date] || 0) + 1;
  });
  return counts;
}

function getCurrentStreak(counts, today) {
  let day = counts[today] ? today : shiftDate(today, -1);
  let streak = 0;

  while (counts[day]) {
    streak += 1;
    day = shiftDate(day, -1);
  }
  return streak;
}

function getLongestStreak(counts) {
  const dates = Object.keys(counts).sort();
  let longest = 0;
  let run = 0;

  dates.forEach((date, index) => {
    run = index > 0 && date === shiftDate(dates[index - 1], 1) ? run + 1 : 1;
    longest = Math.max(longest, run);
  });
  return longest;
}

function getLastDays(today, count) {
  return Array.from({ length: count }, (_, index) =>
    shiftDate(today, index - (count - 1))
  );
}

function hasCleanSweep(tasks) {
  const byDate = {};
  tasks.forEach((task) => {
    if (!byDate[task.date]) byDate[task.date] = [];
    byDate[task.date].push(task);
  });

  return Object.values(byDate).some(
    (dayTasks) =>
      dayTasks.length >= 3 && dayTasks.every((task) => task.completed)
  );
}

function countCompletedGoals(goals, tasks) {
  return goals.filter((goal) => {
    const stats = getCompletionStats(
      tasks.filter((task) => task.goalId === goal.id)
    );
    return stats.total > 0 && stats.done === stats.total;
  }).length;
}

// Share of tasks scheduled in the last 7 days (today included) that are done.
export function getAccountability(tasks, today) {
  const start = shiftDate(today, -6);
  const scheduled = tasks.filter(
    (task) => task.date >= start && task.date <= today
  );

  if (scheduled.length === 0) return null;
  return getCompletionStats(scheduled);
}

export function getProgressStats(goals, tasks, today) {
  const counts = countCompletionsByDate(tasks);
  const currentStreak = getCurrentStreak(counts, today);
  const longestStreak = getLongestStreak(counts);
  const totalCompleted = tasks.filter((task) => task.completed).length;
  const goalsCompleted = countCompletedGoals(goals, tasks);

  const week = getLastDays(today, 7).map((date) => ({
    date,
    count: counts[date] || 0,
    label: formatWeekdayShort(date),
    isToday: date === today,
  }));

  const achievements = [
    {
      id: 'first-step',
      title: 'First step',
      description: 'Complete your first task.',
      unlocked: totalCompleted >= 1,
    },
    {
      id: 'three-day',
      title: 'On a roll',
      description: 'Complete tasks 3 days in a row.',
      unlocked: longestStreak >= 3,
    },
    {
      id: 'seven-day',
      title: 'Full week',
      description: 'Keep a 7-day streak.',
      unlocked: longestStreak >= 7,
    },
    {
      id: 'clean-sweep',
      title: 'Clean sweep',
      description: 'Finish every task on a day with 3 or more.',
      unlocked: hasCleanSweep(tasks),
    },
    {
      id: 'ten-down',
      title: 'Ten down',
      description: 'Complete 10 tasks in total.',
      unlocked: totalCompleted >= 10,
    },
    {
      id: 'goal-getter',
      title: 'Goal getter',
      description: 'Finish every task linked to a goal.',
      unlocked: goalsCompleted >= 1,
    },
  ];

  return {
    currentStreak,
    longestStreak,
    totalCompleted,
    goalsCompleted,
    week,
    activeDays: week.filter((day) => day.count > 0).length,
    accountability: getAccountability(tasks, today),
    achievements,
  };
}
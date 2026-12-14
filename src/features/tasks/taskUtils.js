export function getCompletionStats(tasks) {
  const done = tasks.filter((task) => task.completed).length;
  const total = tasks.length;

  return {
    done,
    total,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
  };
}
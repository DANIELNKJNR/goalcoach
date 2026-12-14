function WeekChart({ days }) {
  const max = Math.max(1, ...days.map((day) => day.count));

  return (
    <ul
      className="grid grid-cols-7 gap-2"
      aria-label="Tasks completed per day over the last 7 days"
    >
      {days.map((day) => {
        const height = day.count > 0 ? Math.max(10, (day.count / max) * 100) : 0;

        return (
          <li key={day.date} className="flex flex-col items-center gap-2">
            <span className="text-xs font-semibold">{day.count}</span>
            <div className="flex h-28 w-full items-end rounded-sm bg-surface-sunken">
              <div
                className="w-full rounded-sm bg-ink transition-[height] duration-500"
                style={{ height: `${height}%` }}
              />
            </div>
            <span
              className={`rounded-sm px-1.5 text-xs ${
                day.isToday
                  ? 'bg-progress font-bold text-ink'
                  : 'text-ink-muted'
              }`}
            >
              {day.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default WeekChart;
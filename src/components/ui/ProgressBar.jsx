function ProgressBar({ value = 0, label = 'Progress' }) {
  const percent = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="h-3 w-full overflow-hidden rounded-full bg-ink p-0.5"
    >
      <div
        className="h-full rounded-full bg-progress transition-[width] duration-500"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export default ProgressBar;
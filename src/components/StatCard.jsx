const tones = {
  default: 'border-line bg-surface',
  progress: 'border-transparent bg-progress',
};

const labelTones = {
  default: 'text-ink-muted',
  progress: 'text-ink',
};

function StatCard({ label, value, tone = 'default' }) {
  return (
    <div className={`rounded-lg border p-5 ${tones[tone]}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-wider ${labelTones[tone]}`}
      >
        {label}
      </p>
      <p className="mt-3 text-4xl font-extrabold tracking-tight">{value}</p>
    </div>
  );
}

export default StatCard;
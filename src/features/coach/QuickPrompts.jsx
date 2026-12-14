import { QUICK_PROMPTS } from './coachReplies';

function QuickPrompts({ onSelect, disabled }) {
  return (
    <div className="mb-3 flex flex-wrap gap-2">
      {QUICK_PROMPTS.map((label) => (
        <button
          key={label}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(label)}
          className="rounded-full border border-ink/40 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-ai disabled:cursor-not-allowed disabled:opacity-50"
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default QuickPrompts;
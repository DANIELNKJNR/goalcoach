import { Sparkles } from 'lucide-react';

function TypingIndicator() {
  return (
    <li className="flex gap-2">
      <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-md bg-ink text-ai">
        <Sparkles size={14} aria-hidden="true" />
      </span>
      <div className="flex items-center gap-1 rounded-lg bg-ai px-4 py-3">
        <span className="sr-only">Coach is typing</span>
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            aria-hidden="true"
            className="size-1.5 animate-bounce rounded-full bg-ink"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
    </li>
  );
}

export default TypingIndicator;
import { Sparkles } from 'lucide-react';

function ChatMessage({ message }) {
  const isCoach = message.role === 'coach';

  return (
    <li className={`flex gap-2 ${isCoach ? 'justify-start' : 'justify-end'}`}>
      {isCoach && (
        <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-md bg-ink text-ai">
          <Sparkles size={14} aria-hidden="true" />
        </span>
      )}
      <p
        className={`max-w-[85%] whitespace-pre-wrap break-words rounded-lg px-4 py-2.5 text-sm ${
          isCoach ? 'bg-ai text-ink' : 'bg-ink text-canvas'
        }`}
      >
        <span className="sr-only">{isCoach ? 'Coach: ' : 'You: '}</span>
        {message.text}
      </p>
    </li>
  );
}

export default ChatMessage;
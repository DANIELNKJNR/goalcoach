import { useState } from 'react';
import { Send } from 'lucide-react';
import Button from '../../components/ui/Button';

function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) return;

    onSend(trimmed);
    setText('');
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <label htmlFor="coach-input" className="sr-only">
        Message your coach
      </label>
      <input
        id="coach-input"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Ask your coach…"
        maxLength={300}
        autoComplete="off"
        className="min-w-0 flex-1 rounded-md border border-ink/50 bg-surface px-3 py-2.5 text-sm placeholder:text-ink-muted hover:border-ink"
      />
      <Button type="submit" icon={Send} disabled={disabled || !text.trim()}>
        Send
      </Button>
    </form>
  );
}

export default ChatInput;
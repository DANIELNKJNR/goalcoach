import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Button from '../components/ui/Button';
import ChatInput from '../features/coach/ChatInput';
import ChatMessage from '../features/coach/ChatMessage';
import CheckInCard from '../features/coach/CheckInCard';
import QuickPrompts from '../features/coach/QuickPrompts';
import TypingIndicator from '../features/coach/TypingIndicator';
import {
  buildCoachContext,
  getCoachReply,
  getWelcomeMessage,
} from '../features/coach/coachReplies';
import {
  addMessage,
  clearMessages,
  selectMessages,
} from '../features/coach/coachSlice';
import { selectAllGoals } from '../features/goals/goalsSlice';
import { selectSettings } from '../features/settings/settingsSlice';
import { selectAllTasks } from '../features/tasks/tasksSlice';
import { getTodayString } from '../utils/dates';

function CoachPage() {
  const dispatch = useDispatch();
  const messages = useSelector(selectMessages);
  const goals = useSelector(selectAllGoals);
  const tasks = useSelector(selectAllTasks);
  const profile = useSelector(selectSettings);
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages.length, typing]);

  function handleSend(text) {
    dispatch(addMessage({ role: 'user', text }));
    setTyping(true);

    const reply = getCoachReply(
      text,
      buildCoachContext(goals, tasks, getTodayString(), profile)
    );

    setTimeout(() => {
      dispatch(addMessage({ role: 'coach', text: reply }));
      setTyping(false);
    }, 600 + Math.random() * 500);
  }

  return (
    <>
      <PageHeader
        eyebrow="AI Coach"
        eyebrowTone="ai"
        title="Your coach"
        subtitle="Check-ins, recommendations and honest feedback."
        action={
          messages.length > 0 && (
            <Button
              variant="ghost"
              icon={Trash2}
              onClick={() => dispatch(clearMessages())}
            >
              Clear chat
            </Button>
          )
        }
      />

      <CheckInCard />

      <section className="mt-6 overflow-hidden rounded-lg border border-line bg-surface shadow-card">
        <ul
          ref={listRef}
          aria-label="Conversation with your coach"
          className="flex max-h-[26rem] min-h-64 flex-col gap-3 overflow-y-auto p-4"
        >
          {messages.length === 0 && (
            <ChatMessage message={getWelcomeMessage(profile.name)} />
          )}
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {typing && <TypingIndicator />}
        </ul>

        <div className="border-t border-line p-3">
          <QuickPrompts onSelect={handleSend} disabled={typing} />
          <ChatInput onSend={handleSend} disabled={typing} />
        </div>
      </section>

      <p className="mt-3 text-xs text-ink-muted">
        Preview mode: replies are generated from your goals and tasks, not by a
        live AI. Real AI coaching comes in a later stage.
      </p>
    </>
  );
}

export default CoachPage;
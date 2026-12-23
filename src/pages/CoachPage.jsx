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
import { requestCoachReply } from '../services/coachService';
import { getTodayString } from '../utils/dates';

const DEFAULT_NOTE =
  'Replies are written by AI using your goals and tasks. Free accounts get 20 AI messages a day.';

function CoachPage() {
  const dispatch = useDispatch();
  const messages = useSelector(selectMessages);
  const goals = useSelector(selectAllGoals);
  const tasks = useSelector(selectAllTasks);
  const profile = useSelector(selectSettings);
  const [typing, setTyping] = useState(false);
  const [note, setNote] = useState(DEFAULT_NOTE);
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages.length, typing]);

  async function handleSend(text) {
    const history = messages
      .slice(-6)
      .map(({ role, text: messageText }) => ({ role, text: messageText }));

    dispatch(addMessage({ role: 'user', text }));
    setTyping(true);

    const today = getTodayString();
    const result = await requestCoachReply({ message: text, history, today });

    let reply = result.reply;

    if (reply) {
      if (typeof result.remaining === 'number') {
        setNote(
          `${result.remaining} AI message${result.remaining === 1 ? '' : 's'} left today.`
        );
      }
    } else {
      reply = getCoachReply(
        text,
        buildCoachContext(goals, tasks, today, profile)
      );
      setNote(
        result.error === 'limit'
          ? "You've used today's AI messages. You'll get basic replies until tomorrow."
          : "The AI coach isn't reachable right now, so you're getting basic replies."
      );
    }

    dispatch(addMessage({ role: 'coach', text: reply }));
    setTyping(false);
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

      <p role="status" className="mt-3 text-xs text-ink-muted">
        {note}
      </p>
    </>
  );
}

export default CoachPage;
import { getDaysLeft } from '../../utils/dates';
import { getProgressStats } from '../progress/progressUtils';

export const QUICK_PROMPTS = [
  'How am I doing?',
  'What should I focus on?',
  "I'm stuck",
  'Give me a push',
];

export function getWelcomeMessage(name) {
  return {
    id: 'welcome',
    role: 'coach',
    text: `Hey${name ? ` ${name}` : ''}! I'm your GoalCoach. Ask how you're doing, what to focus on, or tell me you're stuck. I'll be encouraging, and occasionally annoyingly honest.`,
  };
}

const pick = (options) => options[Math.floor(Math.random() * options.length)];
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const byStyle = (ctx, options) => options[ctx.style] ?? options.balanced;
const addressee = (ctx) => (ctx.name ? `, ${ctx.name}` : '');

export function buildCoachContext(goals, tasks, today, profile = {}) {
  const todayTasks = tasks.filter((task) => task.date === today);
  const openToday = todayTasks.filter((task) => !task.completed);
  const overdue = tasks
    .filter((task) => !task.completed && task.date < today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const nextGoal = goals
    .filter((goal) => goal.targetDate && getDaysLeft(goal.targetDate) >= 0)
    .sort((a, b) => a.targetDate.localeCompare(b.targetDate))[0];
  const stats = getProgressStats(goals, tasks, today);

  return {
    name: profile.name || '',
    style: profile.coachStyle || 'balanced',
    todayTotal: todayTasks.length,
    todayDone: todayTasks.length - openToday.length,
    openToday,
    overdue,
    streak: stats.currentStreak,
    nextGoal: nextGoal
      ? { title: nextGoal.title, daysLeft: getDaysLeft(nextGoal.targetDate) }
      : null,
  };
}

function detectIntent(text) {
  const t = text.toLowerCase();
  const has = (words) => words.some((word) => t.includes(word));

  if (
    has([
      'suicide',
      'kill myself',
      'end my life',
      'want to die',
      'self harm',
      'self-harm',
      'hurt myself',
    ])
  ) {
    return 'crisis';
  }
  if (has(['how am i', 'doing', 'progress', 'status', 'streak', 'score'])) {
    return 'status';
  }
  if (has(['focus', 'priorit', 'what should i', 'start with', 'next'])) {
    return 'focus';
  }
  if (
    has(['stuck', 'overwhelm', 'tired', 'unmotivated', 'procrastinat', "can't", 'cant'])
  ) {
    return 'stuck';
  }
  if (has(['push', 'motivat', 'kick', 'nudge', 'strict'])) return 'push';
  if (/\b(hi|hello|hey)\b/.test(t) || has(['good morning', 'good evening'])) {
    return 'greeting';
  }
  return 'fallback';
}

function statusReply(ctx) {
  if (ctx.todayTotal === 0) {
    return pick([
      "Nothing is scheduled for today yet, and an empty plan is an invitation for distraction. Add two or three tasks in the Planner and I'll hold you to them.",
      "Today is a blank page. That's either exciting or dangerous, depending on what you do next. Plan a few tasks and we'll see.",
    ]);
  }

  if (ctx.openToday.length === 0) {
    return pick([
      `All ${ctx.todayTotal} done for today. I'd say something dramatic, but you've earned a quiet nod instead. Well done${addressee(ctx)}.`,
      `${ctx.todayDone} of ${ctx.todayTotal} complete and nothing left on today's list. That's a clean day.`,
    ]);
  }

  const parts = [
    `You're at ${ctx.todayDone} of ${ctx.todayTotal} for today, with ${plural(ctx.openToday.length, 'task')} to go.`,
  ];
  if (ctx.streak > 0) {
    parts.push(`Your streak is ${plural(ctx.streak, 'day')}.`);
  }
  if (ctx.overdue.length > 0) {
    const n = ctx.overdue.length;
    parts.push(
      byStyle(ctx, {
        gentle: `${plural(n, 'task')} slipped past ${n === 1 ? 'its' : 'their'} date. No stress, we'll pick ${n === 1 ? 'it' : 'them'} up.`,
        balanced: `${plural(n, 'task')} ${n === 1 ? 'is' : 'are'} overdue, so no hiding from those.`,
        strict: `${plural(n, 'task')} overdue. Those come first.`,
      })
    );
  }
  parts.push(`Next up: "${ctx.openToday[0].title}".`);
  return parts.join(' ');
}

function focusReply(ctx) {
  if (ctx.overdue.length > 0) {
    return `Start with what's been waiting longest: "${ctx.overdue[0].title}". It's overdue, and old tasks only get heavier. Clear it, then move on to today's list.`;
  }

  if (ctx.openToday.length > 0) {
    return `Your first move is "${ctx.openToday[0].title}". One thing at a time; the rest of the list can wait its turn.`;
  }

  if (ctx.nextGoal) {
    const { title, daysLeft } = ctx.nextGoal;
    const when =
      daysLeft === 0
        ? 'today'
        : daysLeft === 1
          ? 'tomorrow'
          : `in ${daysLeft} days`;
    return `Today's list is clear. Your next deadline is "${title}", due ${when}. Add a task toward it in the Planner while you're feeling organised.`;
  }

  return "There's nothing to focus on yet. Create a goal, add a task or two in the Planner, and I'll point you at the right one.";
}

function stuckReply(ctx) {
  const opener = 'Being stuck is normal, not a verdict on you.';

  if (ctx.openToday.length === 0) {
    return `${opener} Think of the smallest useful thing you could do, add it to the Planner, and give it ten minutes.`;
  }

  const title = ctx.openToday[0].title;
  return byStyle(ctx, {
    gentle: `${opener} Be kind to yourself. Take "${title}" and give it just five minutes. You're allowed to stop after that.`,
    balanced: `${opener} Make it smaller: take "${title}" and give it just ten minutes. You're allowed to stop after that. Most people don't.`,
    strict: `${opener} It's a reason to shrink the task, not to quit it. "${title}", ten minutes, timer on, phone away. Go.`,
  });
}

function pushReply(ctx) {
  if (ctx.openToday.length === 0) {
    return 'Nothing open right now, which is rare and lovely. Rest without guilt, or get ahead by planning tomorrow.';
  }

  const title = ctx.openToday[0].title;
  return byStyle(ctx, {
    gentle: `No pressure${addressee(ctx)}. Whenever you're ready, open "${title}" and do just the first small step. That already counts.`,
    balanced: pick([
      `Coach voice on: "${title}" is not going to finish itself. I've checked. Ten minutes, phone face-down, go. I'll be here when you're back.`,
      `Alright, no more warming up. Open "${title}" and do the first small step right now. Not later. Now.`,
    ]),
    strict: `${ctx.name ? `${ctx.name}. ` : ''}Enough warming up. "${title}" is on today's list and you know it. Timer, ten minutes, go.`,
  });
}

const CRISIS_REPLY =
  "I'm really sorry you're going through this, and I'm glad you said it. I'm a goal-tracking preview and can't give you the support you deserve. Please reach out to someone you trust, or contact your local emergency number or a crisis line right now. You don't have to carry this alone.";

const FALLBACK_REPLY =
  "I'm still learning to chat freely. Right now I can tell you how you're doing, what to focus on, help when you're stuck, or give you a push. Try one of the buttons below.";

export function getCoachReply(text, ctx) {
  switch (detectIntent(text)) {
    case 'crisis':
      return CRISIS_REPLY;
    case 'status':
      return statusReply(ctx);
    case 'focus':
      return focusReply(ctx);
    case 'stuck':
      return stuckReply(ctx);
    case 'push':
      return pushReply(ctx);
    case 'greeting':
      return `Hey${addressee(ctx)}! Ask me how you're doing, what to focus on, or tell me you're stuck. I handle all three.`;
    default:
      return FALLBACK_REPLY;
  }
}
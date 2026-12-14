import { Award, CheckCheck, Flame, Star, Trophy, Zap } from 'lucide-react';

const icons = {
  'first-step': Star,
  'three-day': Flame,
  'seven-day': Zap,
  'clean-sweep': CheckCheck,
  'ten-down': Award,
  'goal-getter': Trophy,
};

function AchievementList({ achievements }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {achievements.map(({ id, title, description, unlocked }) => {
        const Icon = icons[id];

        return (
          <li
            key={id}
            className={`flex items-start gap-3 rounded-lg border p-4 ${
              unlocked
                ? 'border-transparent bg-progress'
                : 'border-dashed border-ink/30'
            }`}
          >
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-md ${
                unlocked
                  ? 'bg-ink text-progress'
                  : 'bg-surface-sunken text-ink-muted'
              }`}
            >
              <Icon size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold">
                {title}
                <span className="sr-only">
                  {unlocked ? ' (unlocked)' : ' (locked)'}
                </span>
              </p>
              <p
                className={`text-sm ${unlocked ? 'text-ink' : 'text-ink-muted'}`}
              >
                {description}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default AchievementList;
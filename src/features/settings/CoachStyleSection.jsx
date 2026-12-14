import { useDispatch, useSelector } from 'react-redux';
import Card from '../../components/ui/Card';
import { selectSettings, setCoachStyle } from './settingsSlice';

const STYLE_OPTIONS = [
  {
    id: 'gentle',
    label: 'Gentle',
    description: 'Encouraging and low-pressure. Celebrates small wins.',
  },
  {
    id: 'balanced',
    label: 'Balanced',
    description: 'Friendly, with honest nudges when you slip.',
  },
  {
    id: 'strict',
    label: 'Strict',
    description: 'Direct and no-nonsense. Firm, never unkind.',
  },
];

function CoachStyleSection() {
  const dispatch = useDispatch();
  const { coachStyle } = useSelector(selectSettings);

  return (
    <Card>
      <fieldset>
        <legend className="text-lg font-semibold">Coach style</legend>
        <p className="mt-1 mb-4 text-sm text-ink-muted">
          How your coach talks to you in the AI Coach chat.
        </p>

        <div className="flex flex-col gap-2">
          {STYLE_OPTIONS.map(({ id, label, description }) => (
            <label
              key={id}
              className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                coachStyle === id
                  ? 'border-ink bg-ai'
                  : 'border-line bg-surface hover:border-ink/50'
              }`}
            >
              <input
                type="radio"
                name="coach-style"
                value={id}
                checked={coachStyle === id}
                onChange={() => dispatch(setCoachStyle(id))}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-ink ${
                  coachStyle === id ? 'bg-ink' : 'bg-surface'
                }`}
              >
                {coachStyle === id && (
                  <span className="size-1.5 rounded-full bg-ai" />
                )}
              </span>
              <span>
                <span className="block text-sm font-semibold">{label}</span>
                <span className="block text-sm text-ink-muted">
                  {description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </Card>
  );
}

export default CoachStyleSection;
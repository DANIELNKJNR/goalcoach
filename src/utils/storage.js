import { COACH_STYLES } from '../features/settings/settingsSlice';

const STORAGE_KEY = 'goalcoach:state:v1';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;

    const parsed = JSON.parse(raw);
    const settings = parsed?.settings;

    return {
      goals: {
        items: Array.isArray(parsed?.goals?.items) ? parsed.goals.items : [],
      },
      tasks: {
        items: Array.isArray(parsed?.tasks?.items) ? parsed.tasks.items : [],
      },
      coach: {
        messages: Array.isArray(parsed?.coach?.messages)
          ? parsed.coach.messages
          : [],
      },
      settings: {
        name:
          typeof settings?.name === 'string' ? settings.name.slice(0, 40) : '',
        coachStyle: COACH_STYLES.includes(settings?.coachStyle)
          ? settings.coachStyle
          : 'balanced',
      },
    };
  } catch {
    return undefined;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable or full: the app keeps working, just without saving.
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear if storage is unavailable.
  }
}
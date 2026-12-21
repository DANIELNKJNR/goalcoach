import { COACH_STYLES } from '../features/settings/settingsSlice';

const STORAGE_KEY = 'goalcoach:state:v1';

function readRaw() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeRaw(value) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage unavailable or full: the app keeps working without saving.
  }
}

export function loadState() {
  const parsed = readRaw();
  if (!parsed) return undefined;

  const settings = parsed.settings;

  return {
    coach: {
      messages: Array.isArray(parsed.coach?.messages)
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
}

export function saveState({ coach, settings }) {
  writeRaw({ ...(readRaw() ?? {}), coach, settings });
}

// Goals and tasks saved in this browser before accounts existed.
export function loadLegacyData() {
  const parsed = readRaw();

  return {
    goals: Array.isArray(parsed?.goals?.items) ? parsed.goals.items : [],
    tasks: Array.isArray(parsed?.tasks?.items) ? parsed.tasks.items : [],
  };
}

export function clearLegacyData() {
  const existing = readRaw();
  if (!existing) return;

  const rest = { ...existing };
  delete rest.goals;
  delete rest.tasks;
  writeRaw(rest);
}

// Resets chat and settings but keeps any not-yet-imported legacy data.
export function clearLocalPreferences() {
  const existing = readRaw();
  if (!existing) return;

  const rest = { ...existing };
  delete rest.coach;
  delete rest.settings;
  writeRaw(rest);
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear if storage is unavailable.
  }
}
function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function getTodayString() {
  return new Date().toLocaleDateString('en-CA');
}

export function formatDate(dateString) {
  return parseLocalDate(dateString).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatLongDate(dateString) {
  return parseLocalDate(dateString).toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export function formatWeekdayShort(dateString) {
  return parseLocalDate(dateString).toLocaleDateString(undefined, {
    weekday: 'short',
  });
}

export function shiftDate(dateString, days) {
  const date = parseLocalDate(dateString);
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('en-CA');
}

export function getDaysLeft(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((parseLocalDate(dateString) - today) / 86400000);
}
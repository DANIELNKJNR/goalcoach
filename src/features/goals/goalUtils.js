import { getDaysLeft } from '../../utils/dates';

export function getDeadlineInfo(targetDate) {
  if (!targetDate) return null;

  const days = getDaysLeft(targetDate);
  const plural = (n) => (n === 1 ? '' : 's');

  if (days < 0) {
    return { text: `Overdue by ${-days} day${plural(-days)}`, overdue: true };
  }
  if (days === 0) {
    return { text: 'Due today', overdue: false };
  }
  return { text: `${days} day${plural(days)} left`, overdue: false };
}
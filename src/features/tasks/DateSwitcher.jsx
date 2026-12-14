import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import {
  formatLongDate,
  getTodayString,
  shiftDate,
} from '../../utils/dates';

function DateSwitcher({ date, onChange }) {
  const isToday = date === getTodayString();

  return (
    <div className="mb-6 flex items-center gap-2">
      <Button
        variant="secondary"
        icon={ChevronLeft}
        aria-label="Previous day"
        onClick={() => onChange(shiftDate(date, -1))}
      />
      <p className="min-w-0 flex-1 text-center text-sm font-semibold sm:flex-none sm:px-4 sm:text-base">
        {isToday ? 'Today · ' : ''}
        {formatLongDate(date)}
      </p>
      <Button
        variant="secondary"
        icon={ChevronRight}
        aria-label="Next day"
        onClick={() => onChange(shiftDate(date, 1))}
      />
      {!isToday && (
        <Button variant="ghost" onClick={() => onChange(getTodayString())}>
          Today
        </Button>
      )}
    </div>
  );
}

export default DateSwitcher;
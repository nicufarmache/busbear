import { intervalToDuration, format } from 'date-fns';

export function formatTime(time: string, showMoreThan1Hour = true) {
  const date = new Date(time);
  const now = new Date();
  const diff = intervalToDuration({
    start: now,
    end: date
  });
  if (!diff.hours && !diff.minutes) return `Now`;
  if (!diff.hours && (diff.minutes ?? 0) < 0) return `Now`;
  if (!diff.hours) return `${diff.minutes}'`;
  if (showMoreThan1Hour) return `${format(date, 'HH:mm')}`;
}
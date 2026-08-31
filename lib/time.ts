import { format, interval, intervalToDuration, isWithinInterval } from 'date-fns';

export function formatTime(time: string, showMoreThan1Hour = true, nowLabel = 'Now') {
  const date = new Date(time);
  const now = new Date();
  const diff = intervalToDuration({
    start: now,
    end: date
  });
  if (!diff.hours && !diff.minutes) return nowLabel;
  if (!diff.hours && (diff.minutes ?? 0) < 0) return nowLabel;
  if (!diff.hours) return `${diff.minutes}'`;
  if (showMoreThan1Hour) return `${format(date, 'HH:mm')}`;
}

export function formatTimeAbsolute(time: string) {
  const date = new Date(time);
  return `${format(date, 'HH:mm')}`;
}

export function isInInterval(time1: string, time2: string) {
  const now = new Date();
  const date1 = new Date(time1);
  const date2 = new Date(time2);
  return isWithinInterval(now, interval(date1, date2));
}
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

export function getMinutesDiff(targetTime: string, referenceTime: Date | string = new Date()): number {
  const target = new Date(targetTime).getTime();
  const ref = typeof referenceTime === 'string' ? new Date(referenceTime).getTime() : referenceTime.getTime();
  return Math.floor((target - ref) / 60_000);
}

export function formatTransferWait(targetTime: string, referenceTime: Date | string, showMoreThan1Hour = true): string {
  const diffMins = getMinutesDiff(targetTime, referenceTime);
  if (diffMins < 0) return '';
  if (diffMins < 60) return `+${diffMins}'`;
  if (showMoreThan1Hour) return formatTimeAbsolute(targetTime);
  return '';
}

export function isInInterval(time1: string, time2: string) {
  const now = new Date();
  const date1 = new Date(time1);
  const date2 = new Date(time2);
  return isWithinInterval(now, interval(date1, date2));
}
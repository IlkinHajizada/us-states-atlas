import { useEffect, useState } from 'react';
import type { Locale } from '@/config/locales';
import type { TimeZoneId } from '@/data/types';

/** The current time, refreshed every few seconds. Undefined while the page is built on the server. */
export function useNow(every = 5000): Date | undefined {
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick);
    const timer = window.setInterval(tick, every);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [every]);
  return now;
}

const TIME_ZONES: Record<TimeZoneId, string> = {
  eastern: 'America/New_York',
  central: 'America/Chicago',
  mountain: 'America/Denver',
  arizona: 'America/Phoenix',
  pacific: 'America/Los_Angeles',
  alaska: 'America/Anchorage',
  hawaii: 'Pacific/Honolulu',
};

const inZone = (timeZone?: TimeZoneId) => (timeZone ? { timeZone: TIME_ZONES[timeZone] } : {});

/** Every language of the site writes 24-hour time the same way. */
export const formatTime = (now: Date, timeZone?: TimeZoneId) =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', ...inZone(timeZone) }).format(now);

export const formatWeekday = (now: Date, locale: Locale, timeZone?: TimeZoneId) =>
  new Intl.DateTimeFormat(locale, { weekday: 'long', ...inZone(timeZone) }).format(now);

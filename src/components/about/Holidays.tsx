import { useEffect, useState } from 'react';
import type { Locale } from '@/config/locales';
import { getContent } from '@/i18n';
import { upcomingHolidays } from '@/lib/holidays';

/** Dates depend on the visitor's day, so the order is worked out in the browser. */
export default function Holidays({ locale }: { locale: Locale }) {
  const { ui, about } = getContent(locale);
  const t = ui.about.holidays;
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const timer = window.setTimeout(() => setNow(new Date()));
    return () => window.clearTimeout(timer);
  }, []);
  // A fixed date keeps the server-built list complete and readable before that.
  const { list, daysLeft } = upcomingHolidays(now ?? new Date(2026, 0, 1));
  const first = list[0];
  return (
    <>
      <h2>{!now || !first ? t.heading : daysLeft ? t.next(daysLeft) : t.today(about.holidays[first.id])}</h2>
      <ol className="holidays">
        {list.map(({ id, name, date }, i) => (
          <li key={id} className={now && i === 0 ? 'is-next' : undefined}>
            <b>
              {date.getDate()} {ui.format.months[date.getMonth()]}
            </b>
            <span>
              <strong>{name}</strong>
              <small>
                {about.holidays[id]}
                {now && `, ${date.getFullYear()}`}
              </small>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

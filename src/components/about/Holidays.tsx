import { useEffect, useState } from 'react';
import { useContent } from '@/i18n/client';
import type { Edition } from '@/i18n/types';
import { upcomingHolidays } from '@/lib/holidays';
import { textOf } from '@/lib/names';

/** Dates depend on the visitor's day, so the order is worked out in the browser. */
export default function Holidays({ edition }: { edition: Edition }) {
  const { atlas, ui, about } = useContent(edition);
  const t = ui.about.holidays;
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const timer = window.setTimeout(() => setNow(new Date()));
    return () => window.clearTimeout(timer);
  }, []);
  // A fixed date keeps the server-built list complete and readable before that.
  const { list, daysLeft } = upcomingHolidays(atlas.holidays, now ?? new Date(2026, 0, 1));
  const first = list[0];
  return (
    <>
      <h2>
        {!now || !first ? t.heading : daysLeft ? t.next(daysLeft) : t.today(textOf(about.holidays, first.id))}
      </h2>
      <ol className="holidays">
        {list.map(({ id, name, date }, i) => (
          <li key={id} className={now && i === 0 ? 'is-next' : undefined}>
            <b>{ui.format.date(date.getDate(), date.getMonth())}</b>
            <span>
              <strong>{name}</strong>
              <small>{textOf(about.holidays, id)}</small>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

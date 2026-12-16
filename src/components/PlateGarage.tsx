import { useState } from 'react';
import type { Locale } from '@/config/locales';
import { CODES, STATES } from '@/data/atlas';
import { useContent } from '@/i18n/client';
import { gamePath, statePath } from '@/i18n/routes';
import { hasSkill, ownedPlates, ownsPlate, resetProgress, useProgress } from '@/lib/progress';
import { Plate } from './state/Plate';

export default function PlateGarage({ locale }: { locale: Locale }) {
  const { ui } = useContent(locale);
  const t = ui.plates;
  const progress = useProgress();
  const [confirming, setConfirming] = useState(false);
  const order = [...CODES].sort(
    (a, b) =>
      +ownsPlate(progress, b) - +ownsPlate(progress, a) || STATES[a].name.localeCompare(STATES[b].name),
  );
  const reset = () => {
    if (confirming) resetProgress();
    setConfirming(!confirming);
  };
  return (
    <>
      <h1>{t.heading(ownedPlates(progress).length)}</h1>
      <p className="lead">{t.lead}</p>
      <div className="row">
        <a className="btn" href={`${gamePath(locale, 'mixed')}?pool=weak`}>
          {t.practice}
        </a>
        <button type="button" className="btn is-outline" onClick={reset}>
          {confirming ? t.confirm : t.reset}
        </button>
      </div>
      <ul className="plates">
        {order.map((code) => (
          <li key={code}>
            <a href={statePath(locale, code)} aria-label={STATES[code].name}>
              <Plate code={code} earned={ownsPlate(progress, code)} />
            </a>
            <p>
              <span>
                {t.place}: {hasSkill(progress, code, 'place') ? <b>{t.known}</b> : t.unknown}
              </span>
              <span>
                {t.capital}: {hasSkill(progress, code, 'capital') ? <b>{t.known}</b> : t.unknown}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <p className="soft">{t.note}</p>
    </>
  );
}

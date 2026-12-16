import { useState } from 'react';
import { useContent } from '@/i18n/client';
import { gamePath, placePath } from '@/i18n/routes';
import type { Edition } from '@/i18n/types';
import { codesByName, nameOf } from '@/lib/names';
import { countPlates, hasSkill, ownsPlate, resetProgress, useProgress } from '@/lib/progress';
import { Plate } from './place/Plate';

export default function PlateGarage({ edition }: { edition: Edition }) {
  const content = useContent(edition);
  const { atlas, ui } = content;
  const t = ui.plates;
  const progress = useProgress(atlas.id);
  const [confirming, setConfirming] = useState(false);
  const order = codesByName(content).sort((a, b) => +ownsPlate(progress, b) - +ownsPlate(progress, a));
  const reset = () => {
    if (confirming) resetProgress(atlas.id);
    setConfirming(!confirming);
  };
  return (
    <>
      <h1>{t.heading(countPlates(progress))}</h1>
      <p className="lead">{t.lead}</p>
      <div className="row">
        <a className="btn" href={`${gamePath(edition, 'mixed')}?pool=weak`}>
          {t.practice}
        </a>
        <button type="button" className="btn is-outline" onClick={reset}>
          {confirming ? t.confirm : t.reset}
        </button>
      </div>
      <ul className="plates">
        {order.map((code) => (
          <li key={code}>
            <a href={placePath(edition, atlas.places[code])} aria-label={nameOf(content, code)}>
              <Plate content={content} code={code} earned={ownsPlate(progress, code)} />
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

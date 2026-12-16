import { useEffect, useState } from 'react';
import type { Locale } from '@/config/locales';
import { STOPS } from '@/data/regions';
import { STATES } from '@/data/states';
import type { MapCode, StateCode } from '@/data/types';
import { getContent } from '@/i18n';
import { gamePath } from '@/i18n/routes';
import { LAND_DIM, stateColor } from '@/lib/colors';
import { fitStates, HOME } from '@/lib/geo';
import { localName } from '@/lib/names';
import { getProgress, useProgress } from '@/lib/progress';
import { UsMap } from './map/UsMap';
import { Plate } from './state/Plate';
import { SpeakButton } from './state/SpeakButton';

const VIEWS = STOPS.map(({ states }) =>
  (states as readonly StateCode[]).includes('AK') ? HOME : fitStates(states, 34, 260),
);

export default function LearningRoute({ locale }: { locale: Locale }) {
  const { ui, states: texts, about } = getContent(locale);
  const t = ui.route;
  const progress = useProgress();
  const [position, setPosition] = useState({ stop: 0, card: 0 });

  // Start at the first stop that is still open.
  useEffect(() => {
    const open = STOPS.findIndex((stop) => !getProgress().stops.includes(stop.id));
    const timer = window.setTimeout(() => open > 0 && setPosition({ stop: open, card: 0 }));
    return () => window.clearTimeout(timer);
  }, []);

  const stop = STOPS[position.stop] ?? STOPS[0];
  const codes: readonly StateCode[] = stop.states;
  const code = codes[position.card] ?? (codes[0] as StateCode);
  const state = STATES[code];
  const last = position.card === codes.length - 1;
  const testUrl = `${gamePath(locale, 'mixed')}?stop=${stop.id}`;
  const turn = (by: number) => setPosition((p) => ({ ...p, card: p.card + by }));

  const pick = (picked: MapCode) => {
    const index = STOPS.findIndex((s) => (s.states as readonly MapCode[]).includes(picked));
    const found = STOPS[index];
    if (found) setPosition({ stop: index, card: (found.states as readonly MapCode[]).indexOf(picked) });
  };

  return (
    <>
      <ol className="stops scroll">
        {STOPS.map(({ id, states }, i) => {
          const done = progress.stops.includes(id);
          return (
            <li key={id}>
              <button
                type="button"
                className={done ? 'is-done' : undefined}
                aria-pressed={i === position.stop}
                onClick={() => setPosition({ stop: i, card: 0 })}
              >
                <b>{done ? '✓' : states.length}</b>
                {about.stops[id].name}
                {done && <span className="visually-hidden"> ({t.done})</span>}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="split">
        <UsMap
          t={ui.map}
          fill={(c) => ((codes as readonly MapCode[]).includes(c) ? stateColor(c) : LAND_DIM)}
          labels={new Set<MapCode>(codes)}
          selected={code}
          view={VIEWS[position.stop] ?? HOME}
          onPick={pick}
        />
        <div className="card" aria-live="polite">
          <p className="soft">
            {about.stops[stop.id].text}{' '}
            <span className="nowrap">{t.card(position.card + 1, codes.length)}</span>
          </p>
          <Plate code={code} />
          <h2 className="card-title">
            <span>
              {state.name}
              {localName(code, texts) && <small>{localName(code, texts)}</small>}
            </span>
            <SpeakButton text={state.name} label={ui.state.listen} />
          </h2>
          <dl className="facts">
            <dt>{ui.state.capital}</dt>
            <dd>{state.capital}</dd>
            <dt>{ui.state.nickname}</dt>
            <dd>{texts[code].nickname}</dd>
          </dl>
          <p className="hook">{texts[code].hook}</p>
          <p>{texts[code].fact}</p>
          <div className="row">
            <button
              type="button"
              className="btn is-outline"
              disabled={position.card === 0}
              onClick={() => turn(-1)}
            >
              {t.previous}
            </button>
            {last ? (
              <a className="btn" href={testUrl}>
                {t.test}
              </a>
            ) : (
              <button type="button" className="btn" onClick={() => turn(1)}>
                {t.next}
              </button>
            )}
          </div>
          {!last && (
            <a className="quiet-link" href={testUrl}>
              {t.skipToTest}
            </a>
          )}
        </div>
      </div>
    </>
  );
}

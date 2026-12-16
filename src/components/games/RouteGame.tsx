import { useEffect, useState } from 'react';
import type { Locale } from '@/config/locales';
import { CODES, STATES } from '@/data/atlas';
import type { MapCode, StateCode } from '@/data/types';
import { useContent } from '@/i18n/client';
import { ACCENT, LAND } from '@/lib/colors';
import { labelPoint } from '@/lib/geo';
import { neighborsOf, shortestPath } from '@/lib/graph';
import { localName } from '@/lib/names';
import { getProgress, saveBest } from '@/lib/progress';
import { randomInt } from '@/lib/random';
import { UsMap } from '../map/UsMap';

const MAINLAND = CODES.filter((code) => code !== 'AK' && code !== 'HI');
const MIN_STATES = 5;
const MAX_STATES = 9;

function randomRoute(): StateCode[] {
  for (;;) {
    const from = MAINLAND[randomInt(MAINLAND.length)] as StateCode;
    const to = MAINLAND[randomInt(MAINLAND.length)] as StateCode;
    const path = shortestPath(from, to);
    if (path && path.length >= MIN_STATES && path.length <= MAX_STATES) return path;
  }
}

/** Travel between two states by tapping neighbours, crossing as few borders as possible. */
export default function RouteGame({ locale }: { locale: Locale }) {
  const { ui, states: texts } = useContent(locale);
  const t = ui.games.route;
  const [best, setBest] = useState<StateCode[]>(['CA', 'NV', 'UT', 'CO', 'KS', 'MO']);
  const [trip, setTrip] = useState<StateCode[]>(['CA']);
  const [message, setMessage] = useState(t.start);
  const [codes, setCodes] = useState(true);

  const restart = () => {
    const path = randomRoute();
    setBest(path);
    setTrip(path.slice(0, 1));
    setMessage(t.start);
  };
  // The first route is random too, but only after the server-built page has loaded.
  useEffect(() => {
    const timer = window.setTimeout(restart);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once
  }, []);

  const from = best[0] as StateCode;
  const to = best.at(-1) as StateCode;
  const here = trip.at(-1) as StateCode;
  const arrived = here === to;
  const steps = trip.length - 1;
  const shortest = best.length - 1;

  const back = () => {
    setTrip(trip.slice(0, -1));
    setMessage(t.wentBack);
  };
  const go = (code: MapCode) => {
    if (arrived || code === here) return;
    if (code === 'DC') return setMessage(ui.map.dcNotState);
    if (code === trip.at(-2)) return back();
    if (!neighborsOf(here).includes(code)) {
      return setMessage(t.notNeighbors(STATES[code].name, STATES[here].name));
    }
    setTrip([...trip, code]);
    if (code !== to) return setMessage(t.now(STATES[code].name, localName(code, texts)));
    if (steps + 1 > shortest) return setMessage(t.arrived(best.map((c) => STATES[c].name)));
    saveBest('route', (getProgress().best.route ?? 0) + 1);
    setMessage(t.shortest);
  };

  const fill = (code: MapCode) => {
    if (code === to) return ACCENT;
    if ((trip as MapCode[]).includes(code)) return '#fff';
    return arrived && steps > shortest && (best as MapCode[]).includes(code)
      ? 'var(--region-northeast)'
      : LAND;
  };

  return (
    <div className="play">
      <div className="ask" aria-live="polite">
        <h2>
          {STATES[from].name} → {STATES[to].name}
        </h2>
        <p>{t.steps(steps, shortest)}</p>
        <p className="feedback">{message}</p>
        {arrived && (
          <button type="button" className="btn" onClick={restart}>
            {t.fresh}
          </button>
        )}
      </div>
      <div className="board">
        <UsMap
          t={ui.map}
          fill={fill}
          labels={codes || arrived ? 'all' : new Set<MapCode>([...trip, to])}
          selected={here}
          onPick={go}
          overlay={() => (
            <polyline className="trip" points={trip.map((code) => labelPoint(code).join()).join(' ')} />
          )}
        />
      </div>
      {!arrived && (
        <div className="options-row">
          <button type="button" className="chip" disabled={!steps} onClick={back}>
            {t.back}
          </button>
          <button type="button" className="chip" aria-pressed={codes} onClick={() => setCodes(!codes)}>
            {t.codes}
          </button>
          <button type="button" className="chip" onClick={restart}>
            {t.another}
          </button>
        </div>
      )}
    </div>
  );
}

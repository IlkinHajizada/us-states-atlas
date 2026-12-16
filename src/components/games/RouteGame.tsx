import { useEffect, useState } from 'react';
import type { Atlas, MapCode, PlaceCode } from '@/atlases/types';
import { useContent } from '@/i18n/client';
import type { Edition } from '@/i18n/types';
import { ACCENT, LAND } from '@/lib/colors';
import { labelPoint } from '@/lib/geo';
import { neighborsOf, shortestPath } from '@/lib/graph';
import { isPlace, nameOf, otherName } from '@/lib/names';
import { getProgress, saveBest } from '@/lib/progress';
import { randomInt } from '@/lib/random';
import { InteractiveMap } from '../map/InteractiveMap';

const MIN_PLACES = 5;
const MAX_PLACES = 9;

function randomRoute(atlas: Atlas): PlaceCode[] {
  const codes = atlas.codes.filter((code) => neighborsOf(atlas, code).length);
  for (;;) {
    const from = codes[randomInt(codes.length)] as PlaceCode;
    const to = codes[randomInt(codes.length)] as PlaceCode;
    const path = shortestPath(atlas, from, to);
    if (path && path.length >= MIN_PLACES && path.length <= MAX_PLACES) return path;
  }
}

/** Travel between two places by tapping neighbours, crossing as few borders as possible. */
export default function RouteGame({ edition }: { edition: Edition }) {
  const content = useContent(edition);
  const { atlas, ui } = content;
  const t = ui.games.route;
  const [best, setBest] = useState<readonly PlaceCode[]>(atlas.sampleRoute);
  const [trip, setTrip] = useState<readonly PlaceCode[]>(atlas.sampleRoute.slice(0, 1));
  const [message, setMessage] = useState(t.start);
  const [codes, setCodes] = useState(true);

  const restart = () => {
    const path = randomRoute(atlas);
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

  const from = best[0] as PlaceCode;
  const to = best.at(-1) as PlaceCode;
  const here = trip.at(-1) as PlaceCode;
  const arrived = here === to;
  const steps = trip.length - 1;
  const shortest = best.length - 1;

  const back = () => {
    setTrip(trip.slice(0, -1));
    setMessage(t.wentBack);
  };
  const go = (code: MapCode) => {
    if (arrived || code === here) return;
    if (!isPlace(content, code)) return setMessage(ui.district?.notPlace ?? '');
    if (code === trip.at(-2)) return back();
    if (!neighborsOf(atlas, here).includes(code)) {
      return setMessage(t.notNeighbors(nameOf(content, code), nameOf(content, here)));
    }
    setTrip([...trip, code]);
    if (code !== to) return setMessage(t.now(nameOf(content, code), otherName(content, code)));
    if (steps + 1 > shortest) return setMessage(t.arrived(best.map((c) => nameOf(content, c))));
    saveBest(atlas.id, 'route', (getProgress(atlas.id).best.route ?? 0) + 1);
    setMessage(t.shortest);
  };

  const fill = (code: MapCode) => {
    if (code === to) return ACCENT;
    if ((trip as readonly MapCode[]).includes(code)) return '#fff';
    return arrived && steps > shortest && (best as readonly MapCode[]).includes(code) ? '#93d2f5' : LAND;
  };

  return (
    <div className="play">
      <div className="ask" aria-live="polite">
        <h2>
          {nameOf(content, from)} → {nameOf(content, to)}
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
        <InteractiveMap
          content={content}
          fill={fill}
          labels={codes || arrived ? 'all' : new Set<MapCode>([...trip, to])}
          selected={here}
          onPick={go}
          overlay={() => (
            <polyline
              className="trip"
              points={trip.map((code) => labelPoint(atlas.map, code).join()).join(' ')}
            />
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

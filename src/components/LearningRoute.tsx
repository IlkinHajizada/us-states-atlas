import { useEffect, useState } from 'react';
import type { MapCode, PlaceCode, PlaceGroup } from '@/atlases/types';
import { useContent } from '@/i18n/client';
import { gamePath } from '@/i18n/routes';
import type { Edition } from '@/i18n/types';
import { LAND_DIM, placeColor } from '@/lib/colors';
import { fitPlaces } from '@/lib/geo';
import { isPlace, nameOf, otherName, textOf } from '@/lib/names';
import { getProgress, useProgress } from '@/lib/progress';
import { InteractiveMap } from './map/InteractiveMap';
import { FactRows } from './place/FactRows';
import { Plate } from './place/Plate';
import { SpeakButton } from './place/SpeakButton';

export default function LearningRoute({ edition }: { edition: Edition }) {
  const content = useContent(edition);
  const { atlas, ui, places: texts, about } = content;
  const { stops } = atlas;
  const t = ui.route;
  const progress = useProgress(atlas.id);
  const [position, setPosition] = useState({ stop: 0, card: 0 });

  // Start at the first stop that is still open.
  useEffect(() => {
    const open = stops.findIndex((stop) => !getProgress(atlas.id).stops.includes(stop.id));
    const timer = window.setTimeout(() => open > 0 && setPosition({ stop: open, card: 0 }));
    return () => window.clearTimeout(timer);
  }, [atlas.id, stops]);

  const stop = (stops[position.stop] ?? stops[0]) as PlaceGroup;
  const codes = stop.places;
  const code = codes[position.card] ?? (codes[0] as PlaceCode);
  const other = otherName(content, code);
  const last = position.card === codes.length - 1;
  const testUrl = `${gamePath(edition, 'mixed')}?stop=${stop.id}`;
  const turn = (by: number) => setPosition((p) => ({ ...p, card: p.card + by }));

  const pick = (picked: MapCode) => {
    if (!isPlace(content, picked)) return;
    const index = stops.findIndex((s) => s.places.includes(picked));
    const found = stops[index];
    if (found) setPosition({ stop: index, card: found.places.indexOf(picked) });
  };

  return (
    <>
      <ol className="stops scroll">
        {stops.map(({ id, places }, i) => {
          const done = progress.stops.includes(id);
          return (
            <li key={id}>
              <button
                type="button"
                className={done ? 'is-done' : undefined}
                aria-pressed={i === position.stop}
                onClick={() => setPosition({ stop: i, card: 0 })}
              >
                <b>{done ? '✓' : places.length}</b>
                {textOf(about.stops, id).name}
                {done && <span className="visually-hidden"> ({t.done})</span>}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="split">
        <InteractiveMap
          content={content}
          fill={(c) => ((codes as readonly MapCode[]).includes(c) ? placeColor(atlas, c) : LAND_DIM)}
          labels={new Set<MapCode>(codes)}
          selected={code}
          view={fitPlaces(atlas.map, codes, 34, 260)}
          onPick={pick}
        />
        <div className="card" aria-live="polite">
          <p className="soft">
            {textOf(about.stops, stop.id).text}{' '}
            <span className="nowrap">{t.card(position.card + 1, codes.length)}</span>
          </p>
          <Plate content={content} code={code} />
          <h2 className="card-title">
            <span>
              {nameOf(content, code)}
              {other && <small>{other}</small>}
            </span>
            <SpeakButton text={atlas.places[code].name} label={ui.place.listen} />
          </h2>
          <dl className="facts">
            <FactRows rows={atlas.facts(content, code, 'brief')} />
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

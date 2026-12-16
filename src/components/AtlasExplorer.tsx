import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import type { Atlas, MapCode, PlaceCode, SightId } from '@/atlases/types';
import type { Content, Edition } from '@/i18n/types';
import { useContent } from '@/i18n/client';
import { placePath } from '@/i18n/routes';
import { LAND_DIM, onMap, placeColor, regionColor, zoneColor } from '@/lib/colors';
import { fitPlaces, sizeOf, starPoints } from '@/lib/geo';
import { neighborsOf } from '@/lib/graph';
import { isPlace, mapName, nameOf, otherName, regionName, textOf, zoneName } from '@/lib/names';
import { findPlace } from '@/lib/search';
import { formatTime, formatWeekday, useNow } from '@/lib/time';
import { InteractiveMap } from './map/InteractiveMap';
import { FactRows } from './place/FactRows';
import { Plate } from './place/Plate';
import { SpeakButton } from './place/SpeakButton';
import { StreetSigns } from './street/StreetBits';

const LAYERS = ['regions', 'time', 'population', 'history', 'sights'] as const;
type Layer = (typeof LAYERS)[number];

/** From the fewest people to the most; the steps are in the atlas. */
const POPULATION_COLORS = ['#fff1c4', '#ffd46b', '#ffa63d', '#f2713a', '#d8412f'];
const populationColor = (atlas: Atlas, code: MapCode) => {
  const { population } = onMap(atlas, code);
  return POPULATION_COLORS[atlas.populationSteps.filter((step) => population >= step).length] as string;
};

/** Every year in which a place joined the union or left it. */
const unionYears = ({ codes, places }: Atlas): [number, ...number[]] => {
  const years = codes.flatMap((code) => [places[code].joinedYear, places[code].leftYear]);
  return [...new Set(years.filter((year) => year !== null))].sort((a, b) => a - b) as [number, ...number[]];
};

const inUnion = ({ places }: Atlas, code: PlaceCode, year: number) => {
  const { joinedYear, leftYear } = places[code];
  return joinedYear !== null && joinedYear <= year && (leftYear === null || leftYear > year);
};
/** Land outside the union stays faintly visible. */
const unionColor = (atlas: Atlas, code: PlaceCode, year: number) =>
  !inUnion(atlas, code, year) ? LAND_DIM : atlas.places[code].joinedYear === year ? '#fff' : 'var(--yellow)';

export default function AtlasExplorer({ edition }: { edition: Edition }) {
  const content = useContent(edition);
  const { atlas, ui, about } = content;
  const t = ui.atlas;
  const years = useMemo(() => unionYears(atlas), [atlas]);
  const firstYear = years[0];
  const lastYear = years.at(-1) as number;
  const views = useMemo(
    () => [
      { name: t.allViews, view: atlas.map.home },
      ...atlas.views.map(({ region, fit }) => ({
        name: regionName(content, region),
        view: fitPlaces(atlas.map, fit, 10),
      })),
    ],
    [atlas, content, t],
  );
  const [layer, setLayer] = useState<Layer>('regions');
  const [chosen, setChosen] = useState<MapCode>(atlas.start);
  const [sight, setSight] = useState<SightId>(atlas.startSight);
  const [year, setYear] = useState(lastYear);
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState(atlas.map.home);

  // A link such as #TX opens that place's card.
  useEffect(() => {
    const open = () => {
      const code = location.hash.slice(1).toUpperCase();
      if (code in atlas.places) setChosen(code as PlaceCode);
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, [atlas]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setYear((now) => {
        const next = years.find((y) => y > now) ?? lastYear;
        if (next === lastYear) setPlaying(false);
        return next;
      });
    }, 700);
    return () => window.clearInterval(timer);
  }, [lastYear, playing, years]);

  const choose = (code: MapCode) => {
    if (layer === 'sights') setLayer('regions');
    setChosen(code);
    if (isPlace(content, code)) history.replaceState(null, '', `#${code}`);
  };
  const changeLayer = (next: Layer) => {
    setPlaying(false);
    setLayer(next);
  };

  const fill = (code: MapCode): string => {
    switch (layer) {
      case 'regions':
        return placeColor(atlas, code);
      case 'time':
        return zoneColor(onMap(atlas, code).timeZone);
      case 'population':
        return populationColor(atlas, code);
      case 'history':
        if (isPlace(content, code)) return unionColor(atlas, code, year);
        return year >= (atlas.district?.since ?? 0) ? 'var(--land)' : LAND_DIM;
      case 'sights':
        return `color-mix(in srgb, ${placeColor(atlas, code)} 55%, var(--land))`;
    }
  };

  const overlay = (units: number) => {
    if (layer === 'sights') {
      const r = 13 * Math.max(1, Math.min(1.7, units * 0.6));
      return atlas.sights.map(({ id, point: [x, y] }) => {
        return (
          <g key={id} className="sight" onClick={() => setSight(id)}>
            <circle cx={x} cy={y} r={r} fill={id === sight ? 'var(--yellow)' : '#6a3d1f'} />
            <polygon points={starPoints(x, y, r * 0.68)} fill={id === sight ? '#10211c' : '#fff'} />
          </g>
        );
      });
    }
    if (!isPlace(content, chosen) || sizeOf(atlas.map, chosen)[0] / units <= 60) return null;
    const [x, y] = atlas.places[chosen].capitalPoint;
    return <polygon className="capital" points={starPoints(x, y, 8 * units)} strokeWidth={1.4 * units} />;
  };

  return (
    <>
      <div className="row" role="group" aria-label={t.layersLabel}>
        {LAYERS.map((id) => (
          <button
            key={id}
            type="button"
            className="chip"
            aria-pressed={id === layer}
            onClick={() => changeLayer(id)}
          >
            {t.layers[id]}
          </button>
        ))}
      </div>
      <div className="split">
        <div>
          <InteractiveMap
            content={content}
            fill={fill}
            labels={layer === 'sights' ? NO_LABELS : 'all'}
            selected={layer === 'sights' ? undefined : chosen}
            view={view}
            names
            onPick={choose}
            overlay={overlay}
          />
          <a className="to-card" href="#kart">
            {layer === 'sights' ? (
              <b>{textOf(about.sights, sight).name}</b>
            ) : (
              <span>
                <b>{mapName(content, chosen)}</b>{' '}
                {isPlace(content, chosen) && t.briefCapital(content.places[chosen].capital)}
              </span>
            )}
            <u>{layer === 'sights' ? t.readMore : t.toCard}</u>
          </a>
          <div className="legend">
            {layer === 'regions' && <RegionLegend content={content} />}
            {layer === 'time' && <Clocks content={content} />}
            {layer === 'population' && (
              <>
                <ul className="key">
                  {POPULATION_COLORS.map((color, i) => (
                    <li key={color} style={{ '--color': color } as CSSProperties}>
                      <i />
                      {t.populationBins[i]}
                    </li>
                  ))}
                </ul>
                <p>{t.populationHint}</p>
              </>
            )}
            {layer === 'history' && (
              <div className="timeline">
                <b>{year}</b>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    if (!playing) setYear(firstYear);
                    setPlaying(!playing);
                  }}
                >
                  {playing ? t.stop : t.play}
                </button>
                <input
                  type="range"
                  min={firstYear}
                  max={lastYear}
                  value={year}
                  aria-label={t.year}
                  onChange={(e) => {
                    setPlaying(false);
                    setYear(+e.target.value);
                  }}
                />
                <p>{historyText(content, year)}</p>
              </div>
            )}
            {layer === 'sights' && (
              <div className="row">
                {atlas.sights.map(({ id }) => (
                  <button
                    key={id}
                    type="button"
                    className="chip"
                    aria-pressed={id === sight}
                    onClick={() => setSight(id)}
                  >
                    {textOf(about.sights, id).name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="row" role="group" aria-label={t.views}>
            {views.map(({ name, view: next }) => (
              <button key={name} type="button" className="chip" onClick={() => setView([...next])}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <Search content={content} onOpen={choose} />
          <div className="card" id="kart" aria-live="polite">
            {layer === 'sights' ? (
              <SightCard id={sight} content={content} onOpen={choose} />
            ) : isPlace(content, chosen) ? (
              <PlaceCard code={chosen} content={content} onOpen={choose} />
            ) : (
              <DistrictCard content={content} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const NO_LABELS: ReadonlySet<MapCode> = new Set();

function historyText(content: Content, year: number) {
  const { atlas, ui } = content;
  const { codes, places } = atlas;
  const names = (field: 'joinedYear' | 'leftYear') =>
    codes
      .filter((code) => places[code][field] === year)
      .sort((a, b) => (places[a].state?.admittedOrder ?? 0) - (places[b].state?.admittedOrder ?? 0))
      .map((code) => nameOf(content, code));
  const count = codes.filter((code) => inUnion(atlas, code, year)).length;
  return ui.atlas.historyText({ count, joined: names('joinedYear'), left: names('leftYear') });
}

function RegionLegend({ content }: { content: Content }) {
  const { atlas, ui } = content;
  return (
    <>
      <ul className="key">
        {atlas.regions.map((region) => (
          <li key={region} style={{ '--color': regionColor(region) } as CSSProperties}>
            <i />
            {regionName(content, region)}:{' '}
            {ui.atlas.placeCount(atlas.codes.filter((c) => atlas.places[c].region === region).length)}
          </li>
        ))}
      </ul>
      <p>{ui.atlas.regionsHint}</p>
    </>
  );
}

function Clocks({ content }: { content: Content }) {
  const { atlas, edition, ui } = content;
  const now = useNow();
  if (!now) return null;
  return (
    <ul className="clocks">
      {atlas.timeZones.map((id) => (
        <li key={id} style={{ '--color': zoneColor(id) } as CSSProperties}>
          <span>{zoneName(content, id)}</span>
          <b>{formatTime(now, id)}</b>
          <small>{formatWeekday(now, edition.locale, id)}</small>
        </li>
      ))}
      <li className="is-local">
        <span>{ui.atlas.yourTime}</span>
        <b>{formatTime(now)}</b>
        <small>{formatWeekday(now, edition.locale)}</small>
      </li>
    </ul>
  );
}

interface CardProps {
  content: Content;
  onOpen: (code: PlaceCode) => void;
}

function Search({ content, onOpen }: CardProps) {
  const t = content.ui.atlas;
  return (
    <div className="search">
      <label htmlFor="search">{t.search}</label>
      <input
        id="search"
        type="search"
        list="place-names"
        autoComplete="off"
        placeholder={t.searchHint}
        onChange={(e) => {
          const code = findPlace(e.target.value, content);
          if (code) onOpen(code);
        }}
      />
      <datalist id="place-names">
        {content.atlas.codes.map((code) => (
          <option key={code} value={nameOf(content, code)}>
            {content.places[code].capital}
          </option>
        ))}
      </datalist>
    </div>
  );
}

function SightCard({ id, content, onOpen }: CardProps & { id: SightId }) {
  const t = content.ui.atlas;
  const { name, text } = textOf(content.about.sights, id);
  const place = content.atlas.sights.find((s) => s.id === id)?.place;
  const other = place && isPlace(content, place) && otherName(content, place);
  return (
    <>
      <h2 className="card-title">{name}</h2>
      <p>{text}</p>
      {place && isPlace(content, place) && (
        <>
          <p>
            {t.sightPlace}: <b>{nameOf(content, place)}</b>
            {other && ` (${other})`}
          </p>
          <button type="button" className="btn" onClick={() => onOpen(place)}>
            {t.openCard(nameOf(content, place))}
          </button>
        </>
      )}
    </>
  );
}

function DistrictCard({ content: { atlas, ui } }: { content: Content }) {
  const name = atlas.district?.name ?? '';
  return (
    <>
      <h2 className="card-title">
        <span>
          {name}
          <small>{ui.district?.name}</small>
        </span>
        <SpeakButton text={name} label={ui.place.listen} />
      </h2>
      <p className="hook">{ui.district?.hook}</p>
      <p>{ui.district?.text}</p>
    </>
  );
}

function PlaceCard({ code, content, onOpen }: CardProps & { code: PlaceCode }) {
  const { atlas, edition, ui, places } = content;
  const t = ui.place;
  const place = atlas.places[code];
  const other = otherName(content, code);
  const neighbors = useMemo(() => neighborsOf(atlas, code), [atlas, code]);
  const now = useNow();
  return (
    <>
      <Plate content={content} code={code} />
      <h2 className="card-title">
        <span>
          {nameOf(content, code)}
          {other && <small>{other}</small>}
        </span>
        <SpeakButton text={place.name} label={t.listen} />
      </h2>
      <dl className="facts">
        <FactRows
          rows={[
            ...atlas.facts(content, code, 'card'),
            [t.localTime, now ? formatTime(now, place.timeZone) : '–'],
          ]}
        />
      </dl>
      <p className="hook">{places[code].hook}</p>
      <p>{places[code].fact}</p>
      <a className="btn" href={placePath(edition, place)}>
        {t.fullPage}
      </a>
      <p className="soft">{neighbors.length ? t.neighbors(neighbors.length) : t.noNeighbors}</p>
      <div className="codes">
        {neighbors.map((n) => (
          <button key={n} type="button" aria-label={nameOf(content, n)} onClick={() => onOpen(n)}>
            {n}
          </button>
        ))}
      </div>
      <h3>{ui.streetCard.heading}</h3>
      <StreetSigns code={code} content={content} />
    </>
  );
}

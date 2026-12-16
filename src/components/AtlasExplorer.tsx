import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { REGION_IDS, TIME_ZONES } from '@/data/regions';
import { SIGHTS, type SightId } from '@/data/sights';
import { CODES, DC, STATES } from '@/data/states';
import { isStateCode, type MapCode, type StateCode, type TimeZoneId } from '@/data/types';
import type { Locale } from '@/config/locales';
import { getContent, type Content } from '@/i18n';
import { statePath } from '@/i18n/routes';
import { regionColor, stateColor, zoneColor } from '@/lib/colors';
import { fitStates, GEO, HOME, SIGHT_POINTS, sizeOf, starPoints, type ViewBox } from '@/lib/geo';
import { neighborsOf } from '@/lib/graph';
import { localName } from '@/lib/names';
import { findState } from '@/lib/search';
import { formatTime, useNow } from '@/lib/time';
import { UsMap } from './map/UsMap';
import { Plate } from './state/Plate';
import { SpeakButton } from './state/SpeakButton';
import { StreetSigns } from './street/StreetBits';

const LAYERS = ['regions', 'time', 'population', 'history', 'sights'] as const;
type Layer = (typeof LAYERS)[number];

const FIRST_YEAR = 1787;
const LAST_YEAR = 1959;
const ADMISSION_YEARS = [...new Set(CODES.map((code) => STATES[code].admittedYear))].sort();
const POPULATION_BINS: [max: number, color: string][] = [
  [1.5e6, '#fff1c4'],
  [4e6, '#ffd46b'],
  [7.5e6, '#ffa63d'],
  [15e6, '#f2713a'],
  [Infinity, '#d8412f'],
];
const VIEWS: { id: 'all' | 'northeast' | 'south' | 'midwest' | 'west'; view: ViewBox }[] = [
  { id: 'all', view: HOME },
  { id: 'northeast', view: fitStates(['ME', 'NJ', 'PA', 'DE'], 12) },
  { id: 'south', view: fitStates(['TX', 'FL', 'VA'], 8) },
  { id: 'midwest', view: fitStates(['ND', 'OH', 'KS'], 8) },
  { id: 'west', view: fitStates(['WA', 'CA', 'NM', 'MT'], 8) },
];
const START: StateCode = 'NY';

const populationColor = (code: MapCode) => {
  const population = code === 'DC' ? DC.population : STATES[code].population;
  return POPULATION_BINS.find(([max]) => population < max)?.[1] ?? '#d8412f';
};

export default function AtlasExplorer({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const { ui, states, about } = content;
  const t = ui.atlas;
  const [layer, setLayer] = useState<Layer>('regions');
  const [chosen, setChosen] = useState<MapCode>(START);
  const [sight, setSight] = useState<SightId>('grand-canyon');
  const [year, setYear] = useState(LAST_YEAR);
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState<ViewBox>(HOME);

  // A link such as /#TX opens that state's card.
  useEffect(() => {
    const open = () => {
      const code = location.hash.slice(1).toUpperCase();
      if (isStateCode(code)) setChosen(code);
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setYear((now) => {
        const next = ADMISSION_YEARS.find((y) => y > now);
        if (next === undefined || next === LAST_YEAR) setPlaying(false);
        return next ?? LAST_YEAR;
      });
    }, 700);
    return () => window.clearInterval(timer);
  }, [playing]);

  const choose = (code: MapCode) => {
    if (layer === 'sights') setLayer('regions');
    setChosen(code);
    if (isStateCode(code)) history.replaceState(null, '', `#${code}`);
  };
  const changeLayer = (next: Layer) => {
    setPlaying(false);
    setLayer(next);
  };

  const fill = (code: MapCode): string => {
    switch (layer) {
      case 'regions':
        return stateColor(code);
      case 'time':
        return zoneColor(code === 'DC' ? 'eastern' : STATES[code].timeZone);
      case 'population':
        return populationColor(code);
      case 'history': {
        if (code === 'DC') return year >= 1790 ? 'var(--land)' : 'transparent';
        const { admittedYear } = STATES[code];
        return admittedYear < year ? 'var(--yellow)' : admittedYear === year ? '#fff' : 'transparent';
      }
      case 'sights':
        return `color-mix(in srgb, ${stateColor(code)} 55%, var(--land))`;
    }
  };

  const overlay = (units: number) => {
    if (layer === 'sights') {
      const r = 13 * Math.max(1, Math.min(1.7, units * 0.6));
      return SIGHTS.map(({ id }) => {
        const [x, y] = SIGHT_POINTS[id];
        return (
          <g key={id} className="sight" onClick={() => setSight(id)}>
            <circle cx={x} cy={y} r={r} fill={id === sight ? 'var(--yellow)' : '#6a3d1f'} />
            <polygon points={starPoints(x, y, r * 0.68)} fill={id === sight ? '#10211c' : '#fff'} />
          </g>
        );
      });
    }
    if (chosen === 'DC' || sizeOf(chosen)[0] / units <= 60) return null;
    const [x, y] = GEO[chosen].capital;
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
          <UsMap
            t={ui.map}
            fill={fill}
            labels={layer === 'sights' ? NO_LABELS : 'all'}
            selected={layer === 'sights' ? undefined : chosen}
            view={view}
            tooltip={(code) => (code === 'DC' ? DC.name : STATES[code].name)}
            onPick={choose}
            overlay={overlay}
          />
          <a className="to-card" href="#kart">
            {layer === 'sights' ? (
              <b>{about.sights[sight].name}</b>
            ) : chosen === 'DC' ? (
              <b>{DC.name}</b>
            ) : (
              <span>
                <b>{STATES[chosen].name}</b> {t.briefCapital(STATES[chosen].capital)}
              </span>
            )}
            <u>{layer === 'sights' ? t.readMore : t.toCard}</u>
          </a>
          <div className="legend">
            {layer === 'regions' && <RegionLegend ui={ui} />}
            {layer === 'time' && <Clocks ui={ui} locale={locale} />}
            {layer === 'population' && (
              <>
                <ul className="key">
                  {POPULATION_BINS.map(([, color], i) => (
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
                    if (!playing) setYear(FIRST_YEAR);
                    setPlaying(!playing);
                  }}
                >
                  {playing ? t.stop : t.play}
                </button>
                <input
                  type="range"
                  min={FIRST_YEAR}
                  max={LAST_YEAR}
                  value={year}
                  aria-label={t.year}
                  onChange={(e) => {
                    setPlaying(false);
                    setYear(+e.target.value);
                  }}
                />
                <p>{historyText(year, t)}</p>
              </div>
            )}
            {layer === 'sights' && (
              <div className="row">
                {SIGHTS.map(({ id }) => (
                  <button
                    key={id}
                    type="button"
                    className="chip"
                    aria-pressed={id === sight}
                    onClick={() => setSight(id)}
                  >
                    {about.sights[id].name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="row" role="group" aria-label={t.views}>
            {VIEWS.map(({ id, view: next }) => (
              <button key={id} type="button" className="chip" onClick={() => setView([...next])}>
                {id === 'all' ? t.allViews : ui.regions[id]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <Search content={content} onFind={choose} />
          <div className="card" id="kart" aria-live="polite">
            {layer === 'sights' ? (
              <SightCard id={sight} content={content} onOpen={choose} />
            ) : chosen === 'DC' ? (
              <>
                <h2 className="card-title">
                  <span>
                    {DC.name}
                    <small>{t.dc.name}</small>
                  </span>
                  <SpeakButton text={DC.name} label={ui.state.listen} />
                </h2>
                <p className="hook">{t.dc.hook}</p>
                <p>{t.dc.text}</p>
              </>
            ) : (
              <StateCard
                code={chosen}
                locale={locale}
                content={content}
                local={localName(chosen, states)}
                onOpen={choose}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const NO_LABELS: ReadonlySet<MapCode> = new Set();

function historyText(year: number, t: Content['ui']['atlas']) {
  const joined = CODES.filter((code) => STATES[code].admittedYear === year).sort(
    (a, b) => STATES[a].admittedOrder - STATES[b].admittedOrder,
  );
  const count = CODES.filter((code) => STATES[code].admittedYear <= year).length;
  return t.historyText(
    count,
    joined.map((code) => STATES[code].name),
  );
}

function RegionLegend({ ui }: { ui: Content['ui'] }) {
  return (
    <>
      <ul className="key">
        {REGION_IDS.map((region) => (
          <li key={region} style={{ '--color': regionColor(region) } as CSSProperties}>
            <i />
            {ui.regions[region]}:{' '}
            {ui.atlas.stateCount(CODES.filter((c) => STATES[c].region === region).length)}
          </li>
        ))}
      </ul>
      <p>{ui.atlas.regionsHint}</p>
    </>
  );
}

function Clocks({ ui, locale }: { ui: Content['ui']; locale: Locale }) {
  const now = useNow();
  if (!now) return null;
  const zones = Object.entries(TIME_ZONES) as [TimeZoneId, string][];
  return (
    <ul className="clocks">
      {zones.map(([id, zone]) => (
        <li key={id} style={{ '--color': zoneColor(id) } as CSSProperties}>
          <span>{ui.zones[id]}</span>
          <b>{formatTime(now, zone)}</b>
          <small>{weekday(now, locale, zone)}</small>
        </li>
      ))}
      <li className="is-local">
        <span>{ui.atlas.yourTime}</span>
        <b>{formatTime(now)}</b>
        <small>{weekday(now, locale)}</small>
      </li>
    </ul>
  );
}

const weekday = (now: Date, locale: Locale, timeZone?: string) =>
  new Intl.DateTimeFormat(locale, { weekday: 'long', ...(timeZone ? { timeZone } : {}) }).format(now);

function Search({ content, onFind }: { content: Content; onFind: (code: StateCode) => void }) {
  const t = content.ui.atlas;
  return (
    <div className="search">
      <label htmlFor="search">{t.search}</label>
      <input
        id="search"
        type="search"
        list="state-names"
        autoComplete="off"
        placeholder={t.searchHint}
        onChange={(e) => {
          const code = findState(e.target.value, content.states);
          if (code) onFind(code);
        }}
      />
      <datalist id="state-names">
        {CODES.map((code) => (
          <option key={code} value={STATES[code].name}>
            {STATES[code].capital}
          </option>
        ))}
      </datalist>
    </div>
  );
}

function SightCard({
  id,
  content,
  onOpen,
}: {
  id: SightId;
  content: Content;
  onOpen: (code: StateCode) => void;
}) {
  const t = content.ui.atlas;
  const { name, text } = content.about.sights[id];
  const state = SIGHTS.find((s) => s.id === id)?.state;
  return (
    <>
      <h2 className="card-title">{name}</h2>
      <p>{text}</p>
      {state && state !== 'DC' && (
        <>
          <p>
            {t.sightState}: <b>{STATES[state].name}</b> ({content.states[state].name})
          </p>
          <button type="button" className="btn" onClick={() => onOpen(state)}>
            {t.openCard(STATES[state].name)}
          </button>
        </>
      )}
    </>
  );
}

interface StateCardProps {
  code: StateCode;
  locale: Locale;
  content: Content;
  local: string | undefined;
  onOpen: (code: StateCode) => void;
}

function StateCard({ code, locale, content, local, onOpen }: StateCardProps) {
  const { ui, states } = content;
  const t = ui.state;
  const state = STATES[code];
  const neighbors = useMemo(() => neighborsOf(code), [code]);
  const now = useNow();
  return (
    <>
      <Plate code={code} />
      <h2 className="card-title">
        <span>
          {state.name}
          {local && <small>{local}</small>}
        </span>
        <SpeakButton text={state.name} label={t.listen} />
      </h2>
      <dl className="facts">
        <dt>{t.capital}</dt>
        <dd>{state.capital}</dd>
        <dt>{t.largestCity}</dt>
        <dd>{state.largestCity}</dd>
        <dt>{t.population}</dt>
        <dd>{ui.format.digits(state.population)}</dd>
        <dt>{t.admitted}</dt>
        <dd>{t.admittedValue(state.admittedYear, state.admittedOrder)}</dd>
        <dt>{t.localTime}</dt>
        <dd>{now ? formatTime(now, TIME_ZONES[state.timeZone]) : '–'}</dd>
      </dl>
      <p className="hook">{states[code].hook}</p>
      <p>{states[code].fact}</p>
      <a className="btn" href={statePath(locale, code)}>
        {t.fullPage}
      </a>
      <p className="soft">{neighbors.length ? t.neighbors(neighbors.length) : t.noNeighbors}</p>
      <div className="codes">
        {neighbors.map((n) => (
          <button key={n} type="button" aria-label={STATES[n].name} onClick={() => onOpen(n)}>
            {n}
          </button>
        ))}
      </div>
      <h3>{ui.streetCard.heading}</h3>
      <StreetSigns code={code} content={content} />
    </>
  );
}

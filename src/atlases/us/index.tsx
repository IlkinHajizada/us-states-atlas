import facts from 'virtual:atlas/us/facts';
import { regionName, zoneName } from '@/lib/names';
import { REGION_IDS, STATE_CODES, type Atlas, type MapCode, type PlaceCode, type StateFacts } from '../types';
import geo from './geo.json';
import { PLATES } from './plates';
import { SKETCHES } from './sketches';
import type { UsContent } from './types';

const stateOf = (code: PlaceCode) => facts.places[code].state as StateFacts;

/** The 50 states, on the map of us-atlas: 975×610, Albers projection, Alaska and Hawaii as insets. */
const us: Atlas = {
  ...facts,
  id: 'us',
  codes: STATE_CODES,
  englishNames: true,
  regions: REGION_IDS.us,
  timeZones: ['eastern', 'central', 'mountain', 'arizona', 'pacific', 'alaska', 'hawaii'],
  clueGroups: ['signs', 'road', 'plates', 'nature', 'buildings', 'stores'],
  opposites: [['front', 'nofront']],
  district: {
    code: 'DC',
    name: 'Washington, D.C.',
    region: 'south',
    timeZone: 'eastern',
    population: 689_545,
    since: 1790,
  },
  map: {
    sprite: '/maps/us.svg',
    shapes: geo as unknown as Atlas['map']['shapes'],
    codes: Object.keys(geo) as MapCode[],
    home: [-60, -4, 1042, 618],
    insets: ['AK', 'HI'],
    dots: [],
    // prettier-ignore
    labelAt: {
      FL: [792, 520], LA: [562, 476], MI: [688, 192], CA: [76, 285], ID: [198, 168],
      NV: [143, 240], OK: [482, 378], KY: [696, 320], WV: [760, 292], VA: [806, 302],
      AK: [112, 512], HI: [312, 585], MN: [520, 130], NY: [836, 168], TN: [674, 361],
      NH: [893, 144], MD: [826, 257], MA: [889, 173], NJ: [864, 232], DE: [855, 264],
    },
    callouts: {
      VT: { at: [842, 84] },
      NH: { at: [874, 56] },
      MA: { at: [954, 192] },
      RI: { at: [954, 221] },
      CT: { at: [954, 250] },
      NJ: { at: [954, 279] },
      DE: { at: [954, 308] },
      MD: { at: [954, 337], below: 110 },
      DC: { at: [954, 366], below: Infinity },
      HI: { at: [250, 590], below: 260 },
    },
  },
  start: 'NY',
  startSight: 'grand-canyon',
  views: [
    { region: 'northeast', fit: ['ME', 'NJ', 'PA', 'DE'] },
    { region: 'south', fit: ['TX', 'FL', 'VA'] },
    { region: 'midwest', fit: ['ND', 'OH', 'KS'] },
    { region: 'west', fit: ['WA', 'CA', 'NM', 'MT'] },
  ],
  populationSteps: [1.5e6, 4e6, 7.5e6, 15e6],
  sampleRoute: ['CA', 'NV', 'UT', 'CO', 'KS', 'MO'],
  sketches: SKETCHES,

  facts(content, code, size) {
    const { ui, places } = content as UsContent;
    const t = ui.own.facts;
    const { capital, largestCity, population, areaKm2, joinedYear, region, timeZone } = facts.places[code];
    const { electoralVotes, admittedOrder } = stateOf(code);
    if (size === 'brief') {
      return [
        [ui.place.capital, capital],
        [t.nickname, places[code].nickname ?? ''],
      ];
    }
    const card: [string, string][] = [
      [ui.place.capital, capital],
      [ui.place.largestCity, largestCity],
      [ui.place.population, ui.format.digits(population)],
    ];
    const admitted: [string, string] = [t.admitted, t.admittedValue(joinedYear ?? 0, admittedOrder)];
    if (size === 'card') return [...card, admitted];
    return [
      ...card,
      [ui.place.area, ui.format.area(areaKm2)],
      admitted,
      [t.electoralVotes, String(electoralVotes)],
      [ui.place.region, regionName(content, region)],
      [ui.place.timeZone, zoneName(content, timeZone)],
      [t.code, code],
      [t.nickname, places[code].nickname ?? ''],
    ];
  },

  plate: (code) => ({ number: `${code} ${facts.places[code].joinedYear}`, note: stateOf(code).nickname }),

  Marker: ({ code, size, alt }) => (
    <img
      className="marker"
      src={`/shields/${code}.webp`}
      width={size}
      height={size}
      alt={alt}
      loading="lazy"
    />
  ),
  RoadPlate: ({ code }) => {
    const { background, ink } = PLATES[code as keyof typeof PLATES];
    return (
      <span className="blurred-plate" style={{ background, color: ink }} aria-hidden="true">
        <b>ABC 1234</b>
      </span>
    );
  },
  plateTitle: (content, code) => {
    const { own } = (content as UsContent).ui;
    return stateOf(code).frontPlate ? own.frontPlate : own.noFrontPlate;
  },
};

export default us;

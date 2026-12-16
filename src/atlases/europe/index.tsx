import facts from 'virtual:atlas/europe/facts';
import { regionName, zoneName } from '@/lib/names';
import {
  COUNTRY_CODES,
  REGION_IDS,
  type Atlas,
  type CountryFacts,
  type FactLabel,
  type PlaceCode,
} from '../types';
import geo from './geo.json';
import { PLATES } from './plates';
import { SKETCHES } from './sketches';
import { StreetSign } from './StreetSign';
import type { EuropeContent } from './types';

const countryOf = (code: PlaceCode) => facts.places[code].country as CountryFacts;

/** 50 countries, on an equal-area map centred on 17° E, 52° N. Russia and Türkiye run off its edge. */
const europe: Atlas = {
  ...facts,
  id: 'europe',
  codes: COUNTRY_CODES,
  englishNames: false,
  regions: REGION_IDS.europe,
  timeZones: ['iceland', 'west-europe', 'central-europe', 'east-europe', 'moscow', 'caucasus'],
  clueGroups: ['language', 'signs', 'road', 'poles', 'plates', 'buildings', 'nature', 'stores'],
  opposites: [],
  map: {
    sprite: '/maps/europe.svg',
    shapes: geo as unknown as Atlas['map']['shapes'],
    codes: COUNTRY_CODES,
    home: [12, -30, 1018, 806],
    insets: [],
    dots: ['AD', 'LI', 'MC', 'SM', 'VA', 'MT'],
    // prettier-ignore
    labelAt: {
      NO: [399, 194], GB: [248, 361], DK: [391, 318], HR: [480, 535], PT: [73, 594], SI: [441, 521], GR: [563, 657],
      AL: [531, 629], ME: [512, 593], XK: [543, 599],
    },
    callouts: {
      AD: { at: [262, 640] },
      MC: { at: [305, 612] },
      LI: { at: [368, 562] },
      LU: { at: [305, 325] },
      SM: { at: [436, 592] },
      VA: { at: [372, 645] },
      MT: { at: [470, 752] },
    },
  },
  start: 'CZ',
  startSight: 'eiffel-tower',
  views: [
    { region: 'north', fit: ['NO', 'DK', 'FI', 'LT'] },
    { region: 'west', fit: ['IE', 'GB', 'FR', 'NL'] },
    { region: 'central', fit: ['DE', 'PL', 'HU', 'CH'] },
    { region: 'south', fit: ['PT', 'ES', 'IT', 'MT'] },
    { region: 'southeast', fit: ['SI', 'RO', 'GR', 'BG'] },
    { region: 'east', fit: ['BY', 'UA', 'MD'] },
    { region: 'caucasus', fit: ['TR', 'GE', 'AZ', 'AM'] },
  ],
  populationSteps: [1e6, 5e6, 10e6, 40e6],
  sampleRoute: ['PT', 'ES', 'FR', 'DE', 'PL', 'LT'],
  sketches: SKETCHES,

  facts(content, code, size) {
    const { ui, places } = content as EuropeContent;
    const t = ui.own.facts;
    const { capital, largestCity, languages = '', currency = '' } = places[code];
    const { population, areaKm2, joinedYear, leftYear, region, timeZone } = facts.places[code];
    const { nativeName, callingCode, domain, vehicleCode, drivesLeft, schengen } = countryOf(code);
    const native: FactLabel = [t.nativeName, nativeName];
    if (size === 'brief') return [[ui.place.capital, capital], native];
    const card: FactLabel[] = [
      [ui.place.capital, capital],
      [ui.place.largestCity, largestCity],
      [ui.place.population, ui.format.digits(population)],
    ];
    const union: FactLabel = [
      t.eu,
      !joinedYear ? t.euNo : leftYear ? t.euUntil(joinedYear, leftYear) : t.euSince(joinedYear),
    ];
    if (size === 'card') return [...card, union];
    return [
      ...card,
      [ui.place.area, ui.format.area(areaKm2)],
      [t.languages, languages],
      [t.currency, currency],
      union,
      [t.schengen, schengen ? t.yes : t.no],
      [ui.place.region, regionName(content, region)],
      [ui.place.timeZone, zoneName(content, timeZone)],
      [t.callingCode, `+${callingCode}`],
      ...(domain ? ([[t.domain, domain]] satisfies FactLabel[]) : []),
      [t.vehicleCode, vehicleCode],
      [t.drives, drivesLeft ? t.left : t.right],
      native,
    ];
  },

  plate(code) {
    const { vehicleCode, callingCode, nativeName } = countryOf(code);
    return { number: `${vehicleCode} +${callingCode}`, note: nativeName };
  },

  Marker: StreetSign,
  RoadPlate: ({ code }) => {
    const { band, bothEnds, background, ink } = PLATES[code as keyof typeof PLATES];
    return (
      <span
        className={`blurred-plate is-long${band ? ` has-${band}-band` : ''}${bothEnds ? ' has-two-bands' : ''}`}
        style={{ background: background ?? '#fff', color: ink ?? '#17191a' }}
        aria-hidden="true"
      >
        <b>AB 1234</b>
      </span>
    );
  },
  plateTitle: (content, code) => (content as EuropeContent).ui.own.plateCode(countryOf(code).vehicleCode),
};

export default europe;

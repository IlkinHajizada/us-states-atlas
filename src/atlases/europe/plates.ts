import type { COUNTRY_CODES } from '../types';

type CountryCode = (typeof COUNTRY_CODES)[number];

/** How the standard plate looks when street imagery has blurred the letters: colours only. */
interface RoadPlate {
  /** The strip at the left end: blue with the EU stars, plain blue, or none. */
  band?: 'eu' | 'blue';
  /** A second blue strip at the right end. */
  bothEnds?: boolean;
  background?: string;
  ink?: string;
}

// prettier-ignore
export const PLATES: Record<CountryCode, RoadPlate> = {
  AL: { band: 'blue', bothEnds: true }, AD: {}, AM: {}, AT: { band: 'eu' }, AZ: {}, BY: {},
  BE: { band: 'eu', ink: '#a3202f' }, BA: { band: 'blue' }, BG: { band: 'eu' }, HR: { band: 'eu' },
  CY: { band: 'eu' }, CZ: { band: 'eu' }, DK: { band: 'eu' }, EE: { band: 'eu' }, FI: { band: 'eu' },
  FR: { band: 'eu', bothEnds: true }, GE: { band: 'blue' }, DE: { band: 'eu' }, GR: { band: 'eu' },
  HU: { band: 'eu' }, IS: { ink: '#1c3f94' }, IE: { band: 'eu' }, IT: { band: 'eu', bothEnds: true },
  XK: { band: 'blue' }, LV: { band: 'eu' }, LI: { background: '#17191a', ink: '#fff' }, LT: { band: 'eu' },
  LU: { band: 'eu', background: '#f6c21c' }, MT: { band: 'eu' }, MD: { band: 'blue' }, MC: { ink: '#1c3f94' },
  ME: { band: 'blue' }, NL: { band: 'eu', background: '#f6c21c' }, MK: { band: 'blue' }, NO: { band: 'blue' },
  PL: { band: 'eu' }, PT: { band: 'eu' }, RO: { band: 'eu' }, RU: {}, SM: { ink: '#1c3f94' },
  RS: { band: 'blue' }, SK: { band: 'eu' }, SI: { band: 'eu' }, ES: { band: 'eu' }, SE: { band: 'eu' },
  CH: {}, TR: { band: 'blue' }, UA: { band: 'blue' }, GB: {}, VA: {},
};

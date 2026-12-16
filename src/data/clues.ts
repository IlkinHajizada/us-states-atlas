import { CODES, STATES } from './states';
import type { StateCode } from './types';

/**
 * Roadside clues for telling states apart in street-level imagery.
 * Facts come from Plonk It, a community state-clue sheet, Wikipedia (plate designs)
 * and NCSL (front plates). Wording lives in src/i18n.
 */
export const CLUE_GROUPS = ['nature', 'road', 'signs', 'buildings', 'plates', 'stores'] as const;
export type ClueGroup = (typeof CLUE_GROUPS)[number];

export interface Clue {
  id: string;
  group: ClueGroup;
  /** States where the clue is typical. */
  states: readonly StateCode[];
  /** States where it is seen now and then. */
  sometimes?: readonly StateCode[];
  /** Key of a drawing in src/data/sketches.ts. */
  sketch?: string;
}

// prettier-ignore
const ROADSIDE = [
  { id: 'redsoil', group: 'nature', states: ['OK', 'AR', 'LA', 'MS', 'AL', 'GA', 'SC'], sometimes: ['TX', 'TN', 'NC', 'HI'] },
  { id: 'redrock', group: 'nature', states: ['UT', 'AZ', 'NM', 'CO'] },
  { id: 'saguaro', group: 'nature', states: ['AZ'] },
  { id: 'moss', group: 'nature', states: ['LA', 'MS', 'AL', 'GA', 'FL', 'SC'], sometimes: ['TX', 'NC'] },
  { id: 'pines', group: 'nature', states: ['LA', 'AR', 'MS', 'AL', 'GA', 'FL', 'SC', 'NC'], sometimes: ['TX', 'VA', 'TN', 'OK'] },
  { id: 'palm', group: 'nature', states: ['FL', 'CA', 'HI', 'AZ'], sometimes: ['TX', 'NV', 'LA', 'GA', 'SC', 'MS', 'AL'] },
  { id: 'tropic', group: 'nature', states: ['HI'], sometimes: ['FL'] },
  { id: 'sage', group: 'nature', states: ['NV', 'UT', 'WY', 'ID', 'OR'], sometimes: ['CO', 'MT', 'WA', 'CA', 'NM'] },
  { id: 'basin', group: 'nature', states: ['NV', 'UT'], sometimes: ['ID', 'OR', 'CA'] },
  { id: 'peaks', group: 'nature', states: ['AK', 'CO', 'MT', 'WY'], sometimes: ['WA', 'ID', 'UT', 'CA'] },
  { id: 'thin', group: 'nature', states: ['AK'] },
  { id: 'fir', group: 'nature', states: ['WA', 'OR'], sometimes: ['CA', 'ID', 'MT', 'AK'] },
  { id: 'palouse', group: 'nature', states: ['WA'], sometimes: ['OR', 'ID'] },
  { id: 'plains', group: 'nature', states: ['ND', 'SD', 'NE', 'KS'], sometimes: ['OK', 'MT', 'WY', 'CO', 'TX'] },
  { id: 'sandhills', group: 'nature', states: ['NE'] },
  { id: 'badlands', group: 'nature', states: ['SD', 'ND'], sometimes: ['MT'] },
  { id: 'corn', group: 'nature', states: ['IA', 'IL', 'IN', 'NE', 'MN', 'OH'], sometimes: ['SD', 'MO', 'WI', 'KS'] },
  { id: 'canola', group: 'nature', states: ['ND'], sometimes: ['MT'] },
  { id: 'rice', group: 'nature', states: ['AR', 'LA', 'CA'], sometimes: ['TX', 'MS', 'MO'] },
  { id: 'cotton', group: 'nature', states: ['TX', 'GA', 'AR', 'MS'], sometimes: ['AL', 'LA', 'SC', 'NC', 'TN', 'CA', 'AZ'] },
  { id: 'appal', group: 'nature', states: ['WV', 'VA', 'PA', 'TN'], sometimes: ['NC', 'KY', 'NY', 'MD', 'GA'] },
  { id: 'salt', group: 'road', states: ['TX'], sometimes: ['IL', 'NM', 'OK', 'CO'] },
  { id: 'widegap', group: 'road', states: ['TX', 'AR', 'LA', 'MS', 'OR'], sketch: 'gap' },
  { id: 'blackstripe', group: 'road', states: ['CA'], sometimes: ['OK'], sketch: 'black' },
  { id: 'rpm', group: 'road', states: ['GA', 'FL', 'TX', 'CA'], sketch: 'rpm' },
  { id: 'thick', group: 'road', states: ['WV', 'MD', 'DE', 'VA'], sketch: 'thick' },
  { id: 'nocenter', group: 'road', states: ['CA', 'KY'], sketch: 'nocenter' },
  { id: 'concrete', group: 'road', states: ['IA'] },
  { id: 'boxrail', group: 'road', states: ['NY', 'WY'], sketch: 'box' },
  { id: 'wires', group: 'road', states: ['MI'], sketch: 'wires' },
  { id: 'capole', group: 'signs', states: ['CA'], sometimes: ['OR'], sketch: 'capole' },
  { id: 'wiplate', group: 'signs', states: ['WI', 'MI'], sketch: 'wiplate' },
  { id: 'pacific', group: 'signs', states: ['OR', 'UT', 'WY', 'ID'], sometimes: ['CA', 'WA'], sketch: 'pacific' },
  { id: 'hiband', group: 'signs', states: ['HI'], sketch: 'hiband' },
  { id: 'hilang', group: 'signs', states: ['HI'] },
  { id: 'speed', group: 'signs', states: ['OR'], sketch: 'speed' },
  { id: 'letters', group: 'signs', states: ['WI', 'MO'], sketch: 'letters' },
  { id: 'atv', group: 'signs', states: ['WI'] },
  { id: 'housenum', group: 'signs', states: ['WI', 'MI'] },
  { id: 'mnpost', group: 'signs', states: ['MN'], sketch: 'mnpost' },
  { id: 'ksref', group: 'signs', states: ['KS'], sketch: 'ksref' },
  { id: 'okplate', group: 'signs', states: ['OK'], sketch: 'okplate' },
  { id: 'txband', group: 'signs', states: ['TX'], sometimes: ['HI'], sketch: 'txband' },
  { id: 'refmark', group: 'signs', states: ['NY', 'VT'], sketch: 'refmark' },
  { id: 'e2', group: 'signs', states: ['NH'], sketch: 'e2' },
  { id: 'bridge', group: 'signs', states: ['ME', 'NH', 'MA'], sketch: 'bridge' },
  { id: 'paseg', group: 'signs', states: ['PA'], sketch: 'paseg' },
  { id: 'vasign', group: 'signs', states: ['VA'] },
  { id: 'ncsign', group: 'signs', states: ['NC'], sketch: 'ncsign' },
  { id: 'scsign', group: 'signs', states: ['SC'], sketch: 'scsign' },
  { id: 'wvfrac', group: 'signs', states: ['WV'], sketch: 'wvfrac' },
  { id: 'inbridge', group: 'signs', states: ['IN'] },
  { id: 'twopost', group: 'signs', states: ['MI', 'OH', 'MN', 'NY'], sketch: 'twopost' },
  { id: 'dirname', group: 'signs', states: ['UT', 'ID'], sketch: 'dirname' },
  { id: 'crdir', group: 'signs', states: ['IL', 'IN', 'ND'], sketch: 'crdir' },
  { id: 'nvpost', group: 'signs', states: ['NV'], sketch: 'nvpost' },
  { id: 'utpost', group: 'signs', states: ['UT'], sketch: 'utpost' },
  { id: 'square', group: 'signs', states: ['UT', 'AZ', 'ID'], sketch: 'square' },
  { id: 'diamond', group: 'signs', states: ['MT', 'SD'], sketch: 'diamond' },
  { id: 'three', group: 'signs', states: ['NM'], sketch: 'three' },
  { id: 'longref', group: 'signs', states: ['OR'], sometimes: ['CA'], sketch: 'longref' },
  { id: 'copost', group: 'signs', states: ['CO', 'WY'], sketch: 'copost' },
  { id: 'wapost', group: 'signs', states: ['WA'], sketch: 'wapost' },
  { id: 'wipost', group: 'signs', states: ['WI'], sketch: 'wipost' },
  { id: 'pueblo', group: 'buildings', states: ['NM'], sometimes: ['AZ', 'CO'] },
  { id: 'spanish', group: 'buildings', states: ['CA', 'AZ', 'FL', 'NV'], sometimes: ['TX', 'GA'] },
  { id: 'shotgun', group: 'buildings', states: ['LA', 'MS', 'KY'], sometimes: ['TX'] },
  { id: 'triple', group: 'buildings', states: ['MA', 'RI', 'CT', 'NY'] },
  { id: 'shingle', group: 'buildings', states: ['MA', 'RI', 'ME', 'CT'], sometimes: ['NH'] },
  { id: 'stonewall', group: 'buildings', states: ['CT', 'RI', 'MA', 'NH'], sometimes: ['VT', 'ME', 'NY'] },
  { id: 'fence', group: 'buildings', states: ['KY', 'VA', 'TN'], sometimes: ['PA', 'MD', 'WV', 'NC', 'GA'] },
  { id: 'redroof', group: 'buildings', states: ['VA', 'WV', 'KY', 'TN', 'NC', 'AR'], sometimes: ['OH'] },
  { id: 'bigroof', group: 'buildings', states: ['OK', 'TX', 'LA'] },
  { id: 'stilts', group: 'buildings', states: ['LA', 'NC', 'FL', 'TX'], sometimes: ['SC', 'GA', 'MS', 'AL'] },
  { id: 'pumpjack', group: 'buildings', states: ['TX', 'NM', 'ND'], sometimes: ['OK', 'WY'] },
  { id: 'pipeline', group: 'buildings', states: ['AK'] },
  { id: 'yellowpl', group: 'plates', states: ['AK', 'NM', 'NY'], sometimes: ['NJ'] },
  { id: 'greenpl', group: 'plates', states: ['VT'] },
  { id: 'navypl', group: 'plates', states: ['DE'] },
  { id: 'rainbow', group: 'plates', states: ['HI'] },
  { id: 'heb', group: 'stores', states: ['TX'] },
  { id: 'bucees', group: 'stores', states: ['TX'], sometimes: ['AL', 'GA', 'FL', 'TN', 'SC', 'KY'] },
  { id: 'publix', group: 'stores', states: ['FL', 'GA'], sometimes: ['AL', 'SC', 'TN', 'NC', 'VA'] },
  { id: 'wawa', group: 'stores', states: ['NJ', 'PA', 'DE'], sometimes: ['MD', 'VA', 'FL'] },
  { id: 'sheetz', group: 'stores', states: ['PA'], sometimes: ['WV', 'VA', 'MD', 'OH', 'NC'] },
  { id: 'kwik', group: 'stores', states: ['WI', 'MN'], sometimes: ['MI'] },
  { id: 'caseys', group: 'stores', states: ['IA', 'IL', 'MO'], sometimes: ['KS', 'NE', 'MN', 'IN'] },
  { id: 'innout', group: 'stores', states: ['CA'], sometimes: ['NV', 'AZ', 'UT', 'TX', 'OR', 'CO'] },
  { id: 'hyvee', group: 'stores', states: ['IA'], sometimes: ['MN', 'WI', 'IL', 'MO', 'NE'] },
  { id: 'waffle', group: 'stores', states: ['GA'], sometimes: ['AL', 'SC', 'NC', 'TN', 'FL', 'MS', 'LA'] },
] as const satisfies readonly Clue[];

export type ClueId = (typeof ROADSIDE)[number]['id'] | 'front' | 'nofront';

export const CLUES: readonly (Clue & { id: ClueId })[] = [
  ...ROADSIDE,
  { id: 'front', group: 'plates', states: CODES.filter((code) => STATES[code].frontPlate) },
  { id: 'nofront', group: 'plates', states: CODES.filter((code) => !STATES[code].frontPlate) },
];

/** Groups of states that are easy to confuse. */
export const LOOKALIKES = [
  { id: 'plains', states: ['ND', 'SD', 'NE', 'KS'] },
  { id: 'red-rock', states: ['UT', 'AZ', 'NM', 'CO'] },
  { id: 'green-new-england', states: ['VT', 'NH', 'ME'] },
  { id: 'deep-south', states: ['LA', 'MS', 'AL', 'GA'] },
  { id: 'pacific-forest', states: ['WA', 'OR'] },
  { id: 'great-lakes', states: ['WI', 'MI', 'MN'] },
  { id: 'northern-rockies', states: ['MT', 'WY', 'ID'] },
  { id: 'carolinas', states: ['NC', 'SC', 'VA'] },
  { id: 'kentucky-tennessee', states: ['KY', 'TN'] },
] as const satisfies readonly { id: string; states: readonly StateCode[] }[];

export type LookalikeId = (typeof LOOKALIKES)[number]['id'];

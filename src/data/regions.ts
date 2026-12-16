import type { RegionId, StateCode, TimeZoneId } from './types';

export const REGION_IDS: readonly RegionId[] = ['west', 'midwest', 'south', 'northeast'];

export const TIME_ZONES: Record<TimeZoneId, string> = {
  eastern: 'America/New_York',
  central: 'America/Chicago',
  mountain: 'America/Denver',
  arizona: 'America/Phoenix',
  pacific: 'America/Los_Angeles',
  alaska: 'America/Anchorage',
  hawaii: 'Pacific/Honolulu',
};

/** The learning route: small groups of neighbouring states, in order. */
export const STOPS = [
  { id: 'new-england', states: ['ME', 'NH', 'VT', 'MA', 'RI', 'CT'] },
  { id: 'mid-atlantic', states: ['NY', 'NJ', 'PA', 'DE', 'MD'] },
  { id: 'southeast-coast', states: ['VA', 'WV', 'NC', 'SC', 'GA', 'FL'] },
  { id: 'deep-south', states: ['KY', 'TN', 'AL', 'MS', 'AR', 'LA'] },
  { id: 'great-lakes', states: ['OH', 'MI', 'IN', 'IL', 'WI', 'MN'] },
  { id: 'great-plains', states: ['ND', 'SD', 'NE', 'KS', 'IA', 'MO'] },
  { id: 'southwest', states: ['TX', 'OK', 'NM', 'AZ'] },
  { id: 'rockies', states: ['MT', 'ID', 'WY', 'UT', 'CO', 'NV'] },
  { id: 'pacific', states: ['WA', 'OR', 'CA', 'AK', 'HI'] },
] as const satisfies readonly { id: string; states: readonly StateCode[] }[];

export type StopId = (typeof STOPS)[number]['id'];

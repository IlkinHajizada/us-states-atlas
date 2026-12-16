// prettier-ignore
export const STATE_CODES = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'] as const;
export type StateCode = (typeof STATE_CODES)[number];
/** Everything drawn on the map: the 50 states and the District of Columbia. */
export type MapCode = StateCode | 'DC';

export type RegionId = 'west' | 'midwest' | 'south' | 'northeast';
export type TimeZoneId = 'eastern' | 'central' | 'mountain' | 'arizona' | 'pacific' | 'alaska' | 'hawaii';

export const isStateCode = (value: unknown): value is StateCode =>
  (STATE_CODES as readonly unknown[]).includes(value);

// prettier-ignore
export const STATE_CODES = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'] as const;
export type StateCode = (typeof STATE_CODES)[number];
/** Everything drawn on the map: the 50 states and the District of Columbia. */
export type MapCode = StateCode | 'DC';

export const REGION_IDS = ['west', 'midwest', 'south', 'northeast'] as const;
export type RegionId = (typeof REGION_IDS)[number];
export const TIME_ZONE_IDS = [
  'eastern',
  'central',
  'mountain',
  'arizona',
  'pacific',
  'alaska',
  'hawaii',
] as const;
export type TimeZoneId = (typeof TIME_ZONE_IDS)[number];
export const CLUE_GROUPS = ['nature', 'road', 'signs', 'buildings', 'plates', 'stores'] as const;
export type ClueGroup = (typeof CLUE_GROUPS)[number];
/** Lists of short facts shown as "title: text". */
export const NOTE_TOPICS = ['flag', 'nature', 'daily', 'street-order'] as const;
export type NoteTopic = (typeof NOTE_TOPICS)[number];

export const isStateCode = (value: unknown): value is StateCode =>
  (STATE_CODES as readonly unknown[]).includes(value);

/** A place on the map, in the coordinates of /us-map.svg. */
export type Point = readonly [x: number, y: number];

// Language-neutral facts, as read from the database. Columns are explained in src/db/schema.ts.

export interface StateFacts {
  name: string;
  slug: string;
  capital: string;
  capitalPoint: Point;
  largestCity: string;
  nickname: string;
  population: number;
  areaKm2: number;
  electoralVotes: number;
  admittedYear: number;
  admittedOrder: number;
  region: RegionId;
  timeZone: TimeZoneId;
  splitTimeZone: boolean;
  frontPlate: boolean;
}

// Ids of clues, stops and landmarks are whatever the database holds.
export type ClueId = string;
export type StopId = string;
export type SightId = string;

export interface Clue {
  id: ClueId;
  group: ClueGroup;
  /** States where the clue is typical. */
  states: StateCode[];
  /** States where it is seen now and then. */
  sometimes: StateCode[];
  /** Key of a drawing in src/data/sketches.ts. */
  sketch: string | null;
}

/** States that belong together: a stop of the learning route, or states that look alike. */
export interface StateGroup {
  id: string;
  states: StateCode[];
}

export interface Sight {
  id: string;
  state: MapCode;
  point: Point;
}

/** A fixed date or "nth weekday of the month" (-1 = last, weekday 0 = Sunday). */
export type HolidayRule = { month: number; day: number } | { month: number; weekday: number; nth: number };

export interface Holiday {
  id: string;
  name: string;
  rule: HolidayRule;
}

export interface Facts {
  states: Record<StateCode, StateFacts>;
  clues: Clue[];
  lookalikes: StateGroup[];
  stops: StateGroup[];
  sights: Sight[];
  holidays: Holiday[];
}

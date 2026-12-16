import type { ComponentType } from 'react';
import type { Content } from '@/i18n/types';

/** The maps of the site. Each one is a folder next to this file. */
export const ATLAS_IDS = ['us', 'europe'] as const;
export type AtlasId = (typeof ATLAS_IDS)[number];

// prettier-ignore
export const STATE_CODES = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'] as const;
// prettier-ignore
export const COUNTRY_CODES = ['AL', 'AD', 'AM', 'AT', 'AZ', 'BY', 'BE', 'BA', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'GE', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'XK', 'LV', 'LI', 'LT', 'LU', 'MT', 'MD', 'MC', 'ME', 'NL', 'MK', 'NO', 'PL', 'PT', 'RO', 'RU', 'SM', 'RS', 'SK', 'SI', 'ES', 'SE', 'CH', 'TR', 'UA', 'GB', 'VA'] as const;
/**
 * A state or a country. Some codes mean one thing in one atlas and another in the other (DE, GA),
 * so a code is only ever looked up in the atlas it came from.
 */
export type PlaceCode = (typeof STATE_CODES)[number] | (typeof COUNTRY_CODES)[number];
/** Everything drawn on a map: also the District of Columbia. */
export type MapCode = PlaceCode | 'DC';
export const PLACE_CODES: Record<AtlasId, readonly PlaceCode[]> = { us: STATE_CODES, europe: COUNTRY_CODES };

export const REGION_IDS = {
  us: ['west', 'midwest', 'south', 'northeast'],
  europe: ['north', 'west', 'central', 'south', 'southeast', 'east', 'caucasus'],
} as const;
export type RegionId = (typeof REGION_IDS)[AtlasId][number];

/** Time zones with the name the browser knows them by. */
export const TIME_ZONES = {
  eastern: 'America/New_York',
  central: 'America/Chicago',
  mountain: 'America/Denver',
  arizona: 'America/Phoenix',
  pacific: 'America/Los_Angeles',
  alaska: 'America/Anchorage',
  hawaii: 'Pacific/Honolulu',
  iceland: 'Atlantic/Reykjavik',
  'west-europe': 'Europe/London',
  'central-europe': 'Europe/Berlin',
  'east-europe': 'Europe/Athens',
  moscow: 'Europe/Moscow',
  caucasus: 'Asia/Baku',
} as const;
export type TimeZoneId = keyof typeof TIME_ZONES;

export const CLUE_GROUPS = [
  'language',
  'nature',
  'road',
  'signs',
  'poles',
  'buildings',
  'plates',
  'stores',
] as const;
export type ClueGroup = (typeof CLUE_GROUPS)[number];
/** Lists of short facts shown as "title: text". */
export const NOTE_TOPICS = ['flag', 'nature', 'daily', 'street-order'] as const;
export type NoteTopic = (typeof NOTE_TOPICS)[number];

// Language-neutral facts, as read from the database. Columns are explained in src/db/schema.ts.

/** A place on the map, in the coordinates of the atlas's map file. */
export type Point = readonly [x: number, y: number];

export interface StateFacts {
  nickname: string;
  electoralVotes: number;
  admittedOrder: number;
  frontPlate: boolean;
}

export interface CountryFacts {
  nativeName: string;
  vehicleCode: string;
  callingCode: string;
  domain: string | null;
  currency: string;
  drivesLeft: boolean;
  schengen: boolean;
}

export interface PlaceFacts {
  /** In English. */
  name: string;
  slug: string;
  capital: string;
  capitalPoint: Point;
  largestCity: string;
  population: number;
  areaKm2: number;
  region: RegionId;
  timeZone: TimeZoneId;
  splitTimeZone: boolean;
  /** When it became a member of the union the atlas is about: the US or the EU. */
  joinedYear: number | null;
  leftYear: number | null;
  /** Only in the US atlas. */
  state?: StateFacts;
  /** Only in the atlas of Europe. */
  country?: CountryFacts;
}

// Ids of clues, stops and landmarks are whatever the database holds.
export type ClueId = string;
export type StopId = string;
export type SightId = string;

export interface Clue {
  id: ClueId;
  group: ClueGroup;
  /** Places where the clue is typical. */
  places: PlaceCode[];
  /** Places where it is seen now and then. */
  sometimes: PlaceCode[];
  /** Key of a drawing in the atlas's sketches.ts. */
  sketch: string | null;
}

/** Places that belong together: a stop of the learning route, or places that look alike. */
export interface PlaceGroup {
  id: string;
  places: PlaceCode[];
}

export interface Sight {
  id: SightId;
  place: MapCode;
  point: Point;
}

/** A fixed date or "nth weekday of the month" (-1 = last, weekday 0 = Sunday). */
export type HolidayRule = { month: number; day: number } | { month: number; weekday: number; nth: number };

export interface Holiday {
  id: string;
  name: string;
  rule: HolidayRule;
}

/** What the database knows about one atlas, the same in every language. */
export interface Facts {
  places: Record<PlaceCode, PlaceFacts>;
  clues: Clue[];
  lookalikes: PlaceGroup[];
  stops: PlaceGroup[];
  sights: Sight[];
  holidays: Holiday[];
}

// The map

export type ViewBox = readonly [x: number, y: number, width: number, height: number];

export interface Geometry {
  /** left, top, right, bottom */
  box: readonly [number, number, number, number];
  center: Point;
  neighbors: MapCode[];
}

/** A label outside its place, joined to it by a line. */
export interface Callout {
  at: Point;
  /** Used while the place is narrower than this many pixels on the screen; 38 unless set. */
  below?: number;
}

/** Outlines are served once as /maps/<atlas>.svg, so scripts only carry boxes and centres. */
export interface AtlasMap {
  sprite: string;
  shapes: Record<MapCode, Geometry>;
  codes: readonly MapCode[];
  /** The whole map with room for the callouts. */
  home: ViewBox;
  /** Label positions where the geometric centre falls in water or on a border. */
  labelAt: Partial<Record<MapCode, Point>>;
  callouts: Partial<Record<MapCode, Callout>>;
  /** Too small to see: shown as a dot until the map is zoomed in. */
  dots: readonly MapCode[];
  /** Drawn away from their real position, so nothing can be zoomed to fit them. */
  insets: readonly PlaceCode[];
}

// The atlas

export type FactLabel = [label: string, value: string];

/** One map of the site with everything that depends on it. Wording is in Content. */
export interface Atlas extends Facts {
  id: AtlasId;
  codes: readonly PlaceCode[];
  map: AtlasMap;
  /** Games and headings use the English names; the reader's language comes second. */
  englishNames: boolean;
  regions: readonly RegionId[];
  timeZones: readonly TimeZoneId[];
  clueGroups: readonly ClueGroup[];
  /** Clues that cannot both be true. */
  opposites: readonly (readonly [ClueId, ClueId])[];
  /** Drawn on the map, but not a place to learn: Washington, D.C. */
  district?: {
    code: MapCode;
    name: string;
    region: RegionId;
    timeZone: TimeZoneId;
    population: number;
    since: number;
  };
  /** The place whose card is open at first. */
  start: PlaceCode;
  /** The landmark shown first on that layer. */
  startSight: SightId;
  views: readonly { region: RegionId; fit: readonly PlaceCode[] }[];
  /** Upper ends of the first four colour steps of the population layer. */
  populationSteps: readonly [number, number, number, number];
  /** Shown while the first random route is being drawn. */
  sampleRoute: readonly PlaceCode[];
  sketches: Record<string, string>;
  /** Rows of the facts table: on a learning card, on the map's card, on the place's own page. */
  facts: (content: Content, code: PlaceCode, size: 'brief' | 'card' | 'page') => FactLabel[];
  /** What the collectible plate says below the name. */
  plate: (code: PlaceCode) => { number: string; note: string };
  /** The sign that gives a place away: a state route marker, a street name sign. */
  Marker: ComponentType<{ code: PlaceCode; size: number; alt: string }>;
  /** The standard licence plate the way street imagery shows it: colours only. */
  RoadPlate: ComponentType<{ code: PlaceCode }>;
  /** The line next to that plate. */
  plateTitle: (content: Content, code: PlaceCode) => string;
}

import { sql, type SQL } from 'drizzle-orm';
import {
  check,
  foreignKey,
  integer,
  primaryKey,
  real,
  sqliteTable,
  text,
  unique,
  type AnySQLiteColumn,
} from 'drizzle-orm/sqlite-core';
import { ATLAS_IDS, CLUE_GROUPS, NOTE_TOPICS, REGION_IDS, TIME_ZONES } from '../atlases/types.ts';

/**
 * Everything the site knows about the United States and Europe. Facts are stored once; wording
 * is stored per language in the matching *_texts table. After a change here: `npm run db:migrate`.
 */
const oneOf = (column: AnySQLiteColumn, values: readonly string[]): SQL =>
  sql`${column} in (${sql.raw(values.map((value) => `'${value}'`).join(', '))})`;
const id = () => text().primaryKey();
const position = () => integer().notNull();
const locale = () => text().notNull();
const atlas = () => text({ enum: ATLAS_IDS }).notNull();
const place = () =>
  text()
    .notNull()
    .references(() => places.id);

/** US states and European countries. */
export const places = sqliteTable(
  'places',
  {
    /** ISO 3166 code: US-TX, DE. Kosovo has none, so it uses the customary XK. */
    id: id(),
    atlas: atlas(),
    /** In English. */
    name: text().notNull(),
    slug: text().notNull(),
    capital: text().notNull(),
    largestCity: text().notNull(),
    /** States: 2020 Census. Countries: World Bank, 2024. */
    population: integer().notNull(),
    /** Water included. States: US Census Bureau. Countries: World Bank. */
    areaKm2: real().notNull(),
    region: text().notNull(),
    timeZone: text().notNull(),
    /** Part of the place lies in another time zone. */
    splitTimeZone: integer({ mode: 'boolean' }).notNull(),
    capitalLon: real().notNull(),
    capitalLat: real().notNull(),
    /** The year a state was admitted to the US, or a country joined the European Union. */
    joinedYear: integer(),
    leftYear: integer(),
  },
  (t) => [
    unique().on(t.atlas, t.name),
    unique().on(t.atlas, t.slug),
    check('places_atlas', oneOf(t.atlas, ATLAS_IDS)),
    check(
      'places_region',
      sql`(${t.atlas} = 'us' and ${oneOf(t.region, REGION_IDS.us)}) or (${t.atlas} = 'europe' and ${oneOf(t.region, REGION_IDS.europe)})`,
    ),
    check('places_time_zone', oneOf(t.timeZone, Object.keys(TIME_ZONES))),
  ],
);

/** What only US states have. */
export const states = sqliteTable('states', {
  place: text()
    .primaryKey()
    .references(() => places.id),
  nickname: text().notNull(),
  /** 2024 and 2028 elections. */
  electoralVotes: integer().notNull(),
  admittedOrder: integer().notNull().unique(),
  /** A front licence plate is required by law. */
  frontPlate: integer({ mode: 'boolean' }).notNull(),
});

/** What only countries have. */
export const countries = sqliteTable('countries', {
  place: text()
    .primaryKey()
    .references(() => places.id),
  /** The name as the country itself writes it. */
  nativeName: text().notNull(),
  /** Letters on licence plates and stickers: D, F, AZ. */
  vehicleCode: text().notNull().unique(),
  /** Without the plus sign. */
  callingCode: text().notNull(),
  /** With the dot: .de. Kosovo has none. */
  domain: text().unique(),
  /** ISO 4217: EUR, AZN. */
  currency: text().notNull(),
  drivesLeft: integer({ mode: 'boolean' }).notNull(),
  schengen: integer({ mode: 'boolean' }).notNull(),
});

export const placeTexts = sqliteTable(
  'place_texts',
  {
    place: place(),
    locale: locale(),
    name: text().notNull(),
    fact: text().notNull(),
    /** A trick for remembering the place. */
    hook: text().notNull(),
    /** What the roadside usually looks like. */
    landscape: text().notNull(),
    /** What the state route marker or the street name signs look like. */
    marker: text().notNull(),
    /** What the standard plate looks like from a distance. */
    plate: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.place, t.locale] })],
);

export const stateTexts = sqliteTable(
  'state_texts',
  {
    place: text()
      .notNull()
      .references(() => states.place),
    locale: locale(),
    nickname: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.place, t.locale] })],
);

export const countryTexts = sqliteTable(
  'country_texts',
  {
    place: text()
      .notNull()
      .references(() => countries.place),
    locale: locale(),
    capital: text().notNull(),
    largestCity: text().notNull(),
    languages: text().notNull(),
    currency: text().notNull(),
    /** Other names the typing game accepts, a JSON list. */
    aliases: text({ mode: 'json' }).$type<string[]>().notNull(),
  },
  (t) => [primaryKey({ columns: [t.place, t.locale] })],
);

/** Roadside photos from Wikimedia Commons. The files are src/assets/photos/<place>.jpg. */
export const photos = sqliteTable('photos', {
  place: text()
    .primaryKey()
    .references(() => places.id),
  author: text().notNull(),
  license: text().notNull(),
  /** The file's page on Wikimedia Commons. */
  page: text().notNull(),
});

export const photoTexts = sqliteTable(
  'photo_texts',
  {
    place: text()
      .notNull()
      .references(() => photos.place),
    locale: locale(),
    caption: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.place, t.locale] })],
);

/**
 * Roadside clues for telling places apart in street-level imagery. The clues `front` and
 * `nofront` have no rows in clue_places: their states follow from states.front_plate.
 */
export const clues = sqliteTable(
  'clues',
  {
    id: id(),
    atlas: atlas(),
    position: position(),
    group: text({ enum: CLUE_GROUPS }).notNull(),
    /** Key of a drawing in src/atlases/<atlas>/sketches.ts. */
    sketch: text(),
  },
  (t) => [check('clues_group', oneOf(t.group, CLUE_GROUPS))],
);

export const cluePlaces = sqliteTable(
  'clue_places',
  {
    clue: text()
      .notNull()
      .references(() => clues.id),
    place: place(),
    /** Typical for the place, or only seen there now and then. */
    typical: integer({ mode: 'boolean' }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.clue, t.place] })],
);

export const clueTexts = sqliteTable(
  'clue_texts',
  {
    clue: text()
      .notNull()
      .references(() => clues.id),
    locale: locale(),
    title: text().notNull(),
    detail: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.clue, t.locale] })],
);

/** Groups of places that are easy to confuse. */
export const lookalikes = sqliteTable('lookalikes', { id: id(), atlas: atlas(), position: position() });

export const lookalikeTexts = sqliteTable(
  'lookalike_texts',
  {
    lookalike: text()
      .notNull()
      .references(() => lookalikes.id),
    locale: locale(),
    title: text().notNull(),
    tip: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.lookalike, t.locale] })],
);

export const lookalikePlaces = sqliteTable(
  'lookalike_places',
  {
    lookalike: text()
      .notNull()
      .references(() => lookalikes.id),
    place: place(),
    position: position(),
  },
  (t) => [primaryKey({ columns: [t.lookalike, t.place] })],
);

/** What gives each place of the group away. */
export const lookalikePlaceTexts = sqliteTable(
  'lookalike_place_texts',
  {
    lookalike: text().notNull(),
    place: text().notNull(),
    locale: locale(),
    text: text().notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.lookalike, t.place, t.locale] }),
    foreignKey({
      columns: [t.lookalike, t.place],
      foreignColumns: [lookalikePlaces.lookalike, lookalikePlaces.place],
    }),
  ],
);

/** The learning route: small groups of neighbouring places, in order. */
export const stops = sqliteTable('stops', { id: id(), atlas: atlas(), position: position() });

export const stopPlaces = sqliteTable('stop_places', {
  /** The primary key: a place belongs to one stop. */
  place: text()
    .primaryKey()
    .references(() => places.id),
  stop: text()
    .notNull()
    .references(() => stops.id),
  position: position(),
});

export const stopTexts = sqliteTable(
  'stop_texts',
  {
    stop: text()
      .notNull()
      .references(() => stops.id),
    locale: locale(),
    name: text().notNull(),
    text: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.stop, t.locale] })],
);

/** Landmarks. */
export const sights = sqliteTable('sights', {
  id: id(),
  atlas: atlas(),
  position: position(),
  /** Empty for landmarks in Washington, D.C. */
  place: text().references(() => places.id),
  lon: real().notNull(),
  lat: real().notNull(),
});

export const sightTexts = sqliteTable(
  'sight_texts',
  {
    sight: text()
      .notNull()
      .references(() => sights.id),
    locale: locale(),
    name: text().notNull(),
    text: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.sight, t.locale] })],
);

/** Public holidays: either a fixed day, or the nth weekday of the month. */
export const holidays = sqliteTable(
  'holidays',
  {
    id: id(),
    atlas: atlas(),
    name: text().notNull(),
    month: integer().notNull(),
    day: integer(),
    /** 0 is Sunday. */
    weekday: integer(),
    /** -1 is the last one of the month. */
    nth: integer(),
  },
  (t) => [
    check(
      'holidays_rule',
      sql`(${t.day} is not null and ${t.weekday} is null and ${t.nth} is null) or (${t.day} is null and ${t.weekday} is not null and ${t.nth} is not null)`,
    ),
  ],
);

export const holidayTexts = sqliteTable(
  'holiday_texts',
  {
    holiday: text()
      .notNull()
      .references(() => holidays.id),
    locale: locale(),
    text: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.holiday, t.locale] })],
);

/** Turning points in history, at most one per year. */
export const historyTexts = sqliteTable(
  'history_texts',
  { atlas: atlas(), year: integer().notNull(), locale: locale(), text: text().notNull() },
  (t) => [primaryKey({ columns: [t.atlas, t.year, t.locale] })],
);

/** Pairs of places that are easy to mix up. */
export const mixupTexts = sqliteTable(
  'mixup_texts',
  {
    atlas: atlas(),
    position: position(),
    locale: locale(),
    a: text().notNull(),
    b: text().notNull(),
    text: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.atlas, t.position, t.locale] })],
);

/** Questions of the general knowledge quiz. */
export const questionTexts = sqliteTable(
  'question_texts',
  {
    atlas: atlas(),
    position: position(),
    locale: locale(),
    question: text().notNull(),
    answer: text().notNull(),
    /** A JSON list of three. */
    wrong: text({ mode: 'json' }).$type<string[]>().notNull(),
    note: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.atlas, t.position, t.locale] })],
);

/** Short lists of facts shown as "title: text" on the site. */
export const noteTexts = sqliteTable(
  'note_texts',
  {
    atlas: atlas(),
    topic: text({ enum: NOTE_TOPICS }).notNull(),
    position: position(),
    locale: locale(),
    title: text().notNull(),
    text: text().notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.atlas, t.topic, t.position, t.locale] }),
    check('note_texts_topic', oneOf(t.topic, NOTE_TOPICS)),
  ],
);

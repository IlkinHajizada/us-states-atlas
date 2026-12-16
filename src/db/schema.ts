import { sql, type SQL } from 'drizzle-orm';
import {
  check,
  foreignKey,
  integer,
  primaryKey,
  real,
  sqliteTable,
  text,
  type AnySQLiteColumn,
} from 'drizzle-orm/sqlite-core';
import { CLUE_GROUPS, NOTE_TOPICS, REGION_IDS, TIME_ZONE_IDS } from '../data/types.ts';

/**
 * Everything the site knows about the United States. Facts are stored once; wording is stored
 * per language in the matching *_texts table. After a change here: `npm run db:migrate`.
 */
const oneOf = (column: AnySQLiteColumn, values: readonly string[]): SQL =>
  sql`${column} in (${sql.raw(values.map((value) => `'${value}'`).join(', '))})`;
const id = () => text().primaryKey();
const position = () => integer().notNull();
const locale = () => text().notNull();
const stateCode = () =>
  text()
    .notNull()
    .references(() => states.code);

export const states = sqliteTable(
  'states',
  {
    code: text().primaryKey(),
    /** English name, as written on signs. */
    name: text().notNull().unique(),
    slug: text().notNull().unique(),
    capital: text().notNull(),
    largestCity: text().notNull(),
    nickname: text().notNull(),
    /** 2020 Census. */
    population: integer().notNull(),
    /** US Census Bureau, water included. */
    areaKm2: integer().notNull(),
    /** 2024 and 2028 elections. */
    electoralVotes: integer().notNull(),
    admittedYear: integer().notNull(),
    admittedOrder: integer().notNull().unique(),
    region: text({ enum: REGION_IDS }).notNull(),
    timeZone: text({ enum: TIME_ZONE_IDS }).notNull(),
    /** Part of the state lies in a neighbouring time zone. */
    splitTimeZone: integer({ mode: 'boolean' }).notNull(),
    capitalLon: real().notNull(),
    capitalLat: real().notNull(),
    /** A front licence plate is required by law. */
    frontPlate: integer({ mode: 'boolean' }).notNull(),
  },
  (t) => [
    check('states_region', oneOf(t.region, REGION_IDS)),
    check('states_time_zone', oneOf(t.timeZone, TIME_ZONE_IDS)),
  ],
);

export const stateTexts = sqliteTable(
  'state_texts',
  {
    state: stateCode(),
    locale: locale(),
    name: text().notNull(),
    nickname: text().notNull(),
    fact: text().notNull(),
    /** A trick for remembering the state. */
    hook: text().notNull(),
    /** What the roadside usually looks like. */
    landscape: text().notNull(),
    /** What the state route marker looks like. */
    marker: text().notNull(),
    /** What the standard plate looks like from a distance. */
    plate: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.state, t.locale] })],
);

/** Roadside photos from Wikimedia Commons. The files are src/assets/photos/<code>.jpg. */
export const photos = sqliteTable('photos', {
  state: text()
    .primaryKey()
    .references(() => states.code),
  author: text().notNull(),
  license: text().notNull(),
  /** The file's page on Wikimedia Commons. */
  page: text().notNull(),
});

export const photoTexts = sqliteTable(
  'photo_texts',
  {
    state: text()
      .notNull()
      .references(() => photos.state),
    locale: locale(),
    caption: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.state, t.locale] })],
);

/**
 * Roadside clues for telling states apart in street-level imagery. The clues `front` and
 * `nofront` have no rows in clue_states: their states follow from states.front_plate.
 */
export const clues = sqliteTable(
  'clues',
  {
    id: id(),
    position: position(),
    group: text({ enum: CLUE_GROUPS }).notNull(),
    /** Key of a drawing in src/data/sketches.ts. */
    sketch: text(),
  },
  (t) => [check('clues_group', oneOf(t.group, CLUE_GROUPS))],
);

export const clueStates = sqliteTable(
  'clue_states',
  {
    clue: text()
      .notNull()
      .references(() => clues.id),
    state: stateCode(),
    /** Typical for the state, or only seen there now and then. */
    typical: integer({ mode: 'boolean' }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.clue, t.state] })],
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

/** Groups of states that are easy to confuse. */
export const lookalikes = sqliteTable('lookalikes', { id: id(), position: position() });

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

export const lookalikeStates = sqliteTable(
  'lookalike_states',
  {
    lookalike: text()
      .notNull()
      .references(() => lookalikes.id),
    state: stateCode(),
    position: position(),
  },
  (t) => [primaryKey({ columns: [t.lookalike, t.state] })],
);

/** What gives each state of the group away. */
export const lookalikeStateTexts = sqliteTable(
  'lookalike_state_texts',
  {
    lookalike: text().notNull(),
    state: text().notNull(),
    locale: locale(),
    text: text().notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.lookalike, t.state, t.locale] }),
    foreignKey({
      columns: [t.lookalike, t.state],
      foreignColumns: [lookalikeStates.lookalike, lookalikeStates.state],
    }),
  ],
);

/** The learning route: small groups of neighbouring states, in order. */
export const stops = sqliteTable('stops', { id: id(), position: position() });

export const stopStates = sqliteTable('stop_states', {
  /** The primary key: a state belongs to one stop. */
  state: text()
    .primaryKey()
    .references(() => states.code),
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
  position: position(),
  /** Empty for landmarks in Washington, D.C. */
  state: text().references(() => states.code),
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

/** Federal holidays: either a fixed day, or the nth weekday of the month. */
export const holidays = sqliteTable(
  'holidays',
  {
    id: id(),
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

/** Turning points in US history, one per year. */
export const historyTexts = sqliteTable(
  'history_texts',
  { year: integer().notNull(), locale: locale(), text: text().notNull() },
  (t) => [primaryKey({ columns: [t.year, t.locale] })],
);

/** Pairs of places that are easy to mix up. */
export const mixupTexts = sqliteTable(
  'mixup_texts',
  {
    position: position(),
    locale: locale(),
    a: text().notNull(),
    b: text().notNull(),
    text: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.position, t.locale] })],
);

/** Questions of the US quiz. */
export const questionTexts = sqliteTable(
  'question_texts',
  {
    position: position(),
    locale: locale(),
    question: text().notNull(),
    answer: text().notNull(),
    /** A JSON list of three. */
    wrong: text({ mode: 'json' }).$type<string[]>().notNull(),
    note: text().notNull(),
  },
  (t) => [primaryKey({ columns: [t.position, t.locale] })],
);

/** Short lists of facts shown as "title: text" on the site. */
export const noteTexts = sqliteTable(
  'note_texts',
  {
    topic: text({ enum: NOTE_TOPICS }).notNull(),
    position: position(),
    locale: locale(),
    title: text().notNull(),
    text: text().notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.topic, t.position, t.locale] }),
    check('note_texts_topic', oneOf(t.topic, NOTE_TOPICS)),
  ],
);

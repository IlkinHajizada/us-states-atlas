import { asc, eq } from 'drizzle-orm';
import { geoAlbersUsa } from 'd3-geo';
import { LOCALES, type Locale } from '../config/locales.ts';
import type { PhotoCredit } from '../data/photos.ts';
import { STATE_CODES, type Facts, type NoteTopic, type Point, type StateCode } from '../data/types.ts';
import type { DbTexts, StateTexts } from '../i18n/types.ts';
import type { Db } from './connection.ts';
import * as t from './schema.ts';

/** The projection us-atlas used for the outlines. */
const project = geoAlbersUsa().scale(1300).translate([487.5, 305]);

function mapPoint(what: string, lon: number, lat: number): Point {
  const point = project([lon, lat]);
  if (!point) throw new Error(`Database: ${what} (${lon}, ${lat}) is outside the US map`);
  return [Number(point[0].toFixed(1)), Number(point[1].toFixed(1))];
}

/** Fails the build when something has no wording, instead of publishing a page with holes. */
function complete<T extends object>(
  what: string,
  locale: string,
  ids: readonly (string | number)[],
  found: Record<string, T>,
) {
  const missing = ids.filter((id) => {
    const texts = found[id];
    return !texts || Object.values(texts).some((value) => value === '');
  });
  if (missing.length) throw new Error(`Database: no ${locale} text in ${what} for ${missing.join(', ')}`);
  return found;
}

/** Rows as a lookup table: { redsoil: { title, detail } }. */
function lookup<K extends string, Row extends Record<K, string> & { locale: string }>(
  rows: Row[],
  key: K,
): Record<string, Omit<Row, K | 'locale'>> {
  return Object.fromEntries(
    rows.map(({ [key]: id, locale, ...rest }) => [id, rest as unknown as Omit<Row, K | 'locale'>]),
  );
}

export function readFacts(db: Db): Facts {
  const rows = db.select().from(t.states).orderBy(asc(t.states.name)).all();
  if (rows.map((row) => row.code).join() !== STATE_CODES.join()) {
    throw new Error('Database: the table "states" must hold exactly the 50 states');
  }
  const states = Object.fromEntries(
    rows.map(({ code, capitalLon, capitalLat, ...facts }) => [
      code,
      { ...facts, capitalPoint: mapPoint(facts.capital, capitalLon, capitalLat) },
    ]),
  ) as Facts['states'];

  const clueStates = db.select().from(t.clueStates).orderBy(asc(t.clueStates.state)).all();
  const withFrontPlate = (required: boolean) =>
    STATE_CODES.filter((code) => states[code].frontPlate === required);
  const statesOfClue = (clue: string, typical: boolean) => {
    if (clue === 'front' || clue === 'nofront') return typical ? withFrontPlate(clue === 'front') : [];
    return clueStates
      .filter((row) => row.clue === clue && row.typical === typical)
      .map((row) => row.state as StateCode);
  };
  const clues = db
    .select()
    .from(t.clues)
    .orderBy(asc(t.clues.position))
    .all()
    .map(({ id, group, sketch }) => ({
      id,
      group,
      sketch,
      states: statesOfClue(id, true),
      sometimes: statesOfClue(id, false),
    }));

  const inLookalike = db.select().from(t.lookalikeStates).orderBy(asc(t.lookalikeStates.position)).all();
  const inStop = db.select().from(t.stopStates).orderBy(asc(t.stopStates.position)).all();
  return {
    states,
    clues,
    lookalikes: db
      .select()
      .from(t.lookalikes)
      .orderBy(asc(t.lookalikes.position))
      .all()
      .map(({ id }) => ({
        id,
        states: inLookalike.filter((row) => row.lookalike === id).map((row) => row.state as StateCode),
      })),
    stops: db
      .select()
      .from(t.stops)
      .orderBy(asc(t.stops.position))
      .all()
      .map(({ id }) => ({
        id,
        states: inStop.filter((row) => row.stop === id).map((row) => row.state as StateCode),
      })),
    sights: db
      .select()
      .from(t.sights)
      .orderBy(asc(t.sights.position))
      .all()
      .map(({ id, state, lon, lat }) => ({
        id,
        state: (state ?? 'DC') as StateCode | 'DC',
        point: mapPoint(id, lon, lat),
      })),
    holidays: db
      .select()
      .from(t.holidays)
      .orderBy(asc(t.holidays.month))
      .all()
      .map(({ id, name, month, day, weekday, nth }) => ({
        id,
        name,
        // A check in the table guarantees a day, or else a weekday and its number.
        rule: day === null ? { month, weekday: weekday as number, nth: nth as number } : { month, day },
      })),
  };
}

/** All wording in one language. */
export function readTexts(db: Db, locale: Locale): DbTexts {
  const ids = <T extends typeof t.clues | typeof t.lookalikes | typeof t.stops | typeof t.sights>(table: T) =>
    db
      .select({ id: table.id })
      .from(table)
      .all()
      .map((row) => row.id);

  const lookalikeStates = db.select().from(t.lookalikeStates).all();
  const lookalikeStateTexts = db
    .select()
    .from(t.lookalikeStateTexts)
    .where(eq(t.lookalikeStateTexts.locale, locale))
    .all();
  complete(
    'lookalike_state_texts',
    locale,
    lookalikeStates.map((row) => `${row.lookalike}/${row.state}`),
    Object.fromEntries(lookalikeStateTexts.map((row) => [`${row.lookalike}/${row.state}`, row])),
  );

  const notes = db
    .select()
    .from(t.noteTexts)
    .where(eq(t.noteTexts.locale, locale))
    .orderBy(asc(t.noteTexts.position))
    .all();
  const notesOn = (topic: NoteTopic) =>
    notes.filter((note) => note.topic === topic).map(({ title, text }) => ({ title, text }));

  return {
    states: complete(
      'state_texts',
      locale,
      STATE_CODES,
      lookup(db.select().from(t.stateTexts).where(eq(t.stateTexts.locale, locale)).all(), 'state'),
    ) as StateTexts,
    street: {
      clues: complete(
        'clue_texts',
        locale,
        ids(t.clues),
        lookup(db.select().from(t.clueTexts).where(eq(t.clueTexts.locale, locale)).all(), 'clue'),
      ),
      lookalikes: Object.fromEntries(
        Object.entries(
          complete(
            'lookalike_texts',
            locale,
            ids(t.lookalikes),
            lookup(
              db.select().from(t.lookalikeTexts).where(eq(t.lookalikeTexts.locale, locale)).all(),
              'lookalike',
            ),
          ),
        ).map(([id, texts]) => [
          id,
          {
            ...texts,
            states: Object.fromEntries(
              lookalikeStateTexts.filter((row) => row.lookalike === id).map((row) => [row.state, row.text]),
            ),
          },
        ]),
      ),
      order: notesOn('street-order'),
    },
    about: {
      sights: complete(
        'sight_texts',
        locale,
        ids(t.sights),
        lookup(db.select().from(t.sightTexts).where(eq(t.sightTexts.locale, locale)).all(), 'sight'),
      ),
      stops: complete(
        'stop_texts',
        locale,
        ids(t.stops),
        lookup(db.select().from(t.stopTexts).where(eq(t.stopTexts.locale, locale)).all(), 'stop'),
      ),
      holidays: Object.fromEntries(
        Object.entries(
          complete(
            'holiday_texts',
            locale,
            db
              .select()
              .from(t.holidays)
              .all()
              .map((row) => row.id),
            lookup(
              db.select().from(t.holidayTexts).where(eq(t.holidayTexts.locale, locale)).all(),
              'holiday',
            ),
          ),
        ).map(([id, { text }]) => [id, text]),
      ),
      history: db
        .select({ year: t.historyTexts.year, text: t.historyTexts.text })
        .from(t.historyTexts)
        .where(eq(t.historyTexts.locale, locale))
        .orderBy(asc(t.historyTexts.year))
        .all(),
      mixups: db
        .select({ a: t.mixupTexts.a, b: t.mixupTexts.b, text: t.mixupTexts.text })
        .from(t.mixupTexts)
        .where(eq(t.mixupTexts.locale, locale))
        .orderBy(asc(t.mixupTexts.position))
        .all(),
      civics: db
        .select({
          question: t.questionTexts.question,
          answer: t.questionTexts.answer,
          wrong: t.questionTexts.wrong,
          note: t.questionTexts.note,
        })
        .from(t.questionTexts)
        .where(eq(t.questionTexts.locale, locale))
        .orderBy(asc(t.questionTexts.position))
        .all(),
      flag: notesOn('flag'),
      nature: notesOn('nature'),
      daily: notesOn('daily'),
    },
  };
}

export function readPhotos(db: Db): Partial<Record<StateCode, PhotoCredit>> {
  const captions = db.select().from(t.photoTexts).all();
  return Object.fromEntries(
    db
      .select()
      .from(t.photos)
      .orderBy(asc(t.photos.state))
      .all()
      .map(({ state, ...credit }) => {
        const own = captions.filter((row) => row.state === state);
        const caption = Object.fromEntries(own.map((row) => [row.locale, row.caption]));
        const missing = LOCALES.filter((locale) => !caption[locale]);
        if (missing.length) {
          throw new Error(`Database: no ${missing.join(', ')} text in photo_texts for ${state}`);
        }
        return [state, { ...credit, caption: caption as PhotoCredit['caption'] }];
      }),
  );
}

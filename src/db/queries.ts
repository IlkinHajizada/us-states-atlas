import { and, asc, eq } from 'drizzle-orm';
import { PROJECTIONS } from '../atlases/projections.ts';
import {
  PLACE_CODES,
  type AtlasId,
  type Facts,
  type MapCode,
  type NoteTopic,
  type PlaceCode,
  type PlaceFacts,
  type Point,
} from '../atlases/types.ts';
import { LOCALES, type Locale } from '../config/locales.ts';
import type { DbTexts, PlaceTexts } from '../i18n/types.ts';
import type { PhotoCredit } from '../lib/photos.ts';
import type { Db } from './connection.ts';
import * as t from './schema.ts';

/** Inside an atlas a place goes by its own code: US-TX is TX. */
const codeOf = (id: string) => id.replace('US-', '') as PlaceCode;

function mapPoint(atlas: AtlasId, what: string, lon: number, lat: number): Point {
  const point = PROJECTIONS[atlas]([lon, lat]);
  if (!point) throw new Error(`Database: ${what} (${lon}, ${lat}) is outside the map`);
  return [Number(point[0].toFixed(2)), Number(point[1].toFixed(2))];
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

function readPlaces(db: Db, atlas: AtlasId) {
  const rows = db.select().from(t.places).where(eq(t.places.atlas, atlas)).orderBy(asc(t.places.name)).all();
  if (rows.map((row) => codeOf(row.id)).join() !== PLACE_CODES[atlas].join()) {
    throw new Error(`Database: the table "places" must hold exactly the ${atlas} places of src/atlases/types.ts`);
  }
  const states = new Map(db.select().from(t.states).all().map(({ place, ...facts }) => [place, facts]));
  const countries = new Map(db.select().from(t.countries).all().map(({ place, ...facts }) => [place, facts]));
  return Object.fromEntries(
    rows.map(({ id, atlas: _, capitalLon, capitalLat, ...facts }) => {
      const state = states.get(id);
      const country = countries.get(id);
      if (!state && !country) throw new Error(`Database: ${id} is neither in "states" nor in "countries"`);
      const place = {
        ...facts,
        capitalPoint: mapPoint(atlas, facts.capital, capitalLon, capitalLat),
        ...(state && { state }),
        ...(country && { country }),
      };
      return [codeOf(id), place as PlaceFacts];
    }),
  ) as Facts['places'];
}

export function readFacts(db: Db, atlas: AtlasId): Facts {
  const places = readPlaces(db, atlas);
  const codes = PLACE_CODES[atlas];

  const cluePlaces = db.select().from(t.cluePlaces).orderBy(asc(t.cluePlaces.place)).all();
  const placesOfClue = (clue: string, typical: boolean) => {
    if (clue === 'front' || clue === 'nofront') {
      return typical ? codes.filter((code) => places[code].state?.frontPlate === (clue === 'front')) : [];
    }
    return cluePlaces
      .filter((row) => row.clue === clue && row.typical === typical)
      .map((row) => codeOf(row.place));
  };
  const clues = db
    .select()
    .from(t.clues)
    .where(eq(t.clues.atlas, atlas))
    .orderBy(asc(t.clues.position))
    .all()
    .map(({ id, group, sketch }) => ({
      id,
      group,
      sketch,
      places: placesOfClue(id, true),
      sometimes: placesOfClue(id, false),
    }));

  const inLookalike = db.select().from(t.lookalikePlaces).orderBy(asc(t.lookalikePlaces.position)).all();
  const inStop = db.select().from(t.stopPlaces).orderBy(asc(t.stopPlaces.position)).all();
  return {
    places,
    clues,
    lookalikes: db
      .select()
      .from(t.lookalikes)
      .where(eq(t.lookalikes.atlas, atlas))
      .orderBy(asc(t.lookalikes.position))
      .all()
      .map(({ id }) => ({
        id,
        places: inLookalike.filter((row) => row.lookalike === id).map((row) => codeOf(row.place)),
      })),
    stops: db
      .select()
      .from(t.stops)
      .where(eq(t.stops.atlas, atlas))
      .orderBy(asc(t.stops.position))
      .all()
      .map(({ id }) => ({
        id,
        places: inStop.filter((row) => row.stop === id).map((row) => codeOf(row.place)),
      })),
    sights: db
      .select()
      .from(t.sights)
      .where(eq(t.sights.atlas, atlas))
      .orderBy(asc(t.sights.position))
      .all()
      .map(({ id, place, lon, lat }) => ({
        id,
        place: (place ? codeOf(place) : 'DC') as MapCode,
        point: mapPoint(atlas, id, lon, lat),
      })),
    holidays: db
      .select()
      .from(t.holidays)
      .where(eq(t.holidays.atlas, atlas))
      .orderBy(asc(t.holidays.month), asc(t.holidays.day))
      .all()
      .map(({ id, name, month, day, weekday, nth }) => ({
        id,
        name,
        // A check in the table guarantees a day, or else a weekday and its number.
        rule: day === null ? { month, weekday: weekday as number, nth: nth as number } : { month, day },
      })),
  };
}

function readPlaceTexts(db: Db, atlas: AtlasId, locale: Locale): PlaceTexts {
  const common = db
    .select({ id: t.places.id, capital: t.places.capital, largestCity: t.places.largestCity, texts: t.placeTexts })
    .from(t.places)
    .innerJoin(t.placeTexts, and(eq(t.placeTexts.place, t.places.id), eq(t.placeTexts.locale, locale)))
    .where(eq(t.places.atlas, atlas))
    .all();
  const own = new Map<string, object>(
    [
      ...db.select().from(t.stateTexts).where(eq(t.stateTexts.locale, locale)).all(),
      ...db.select().from(t.countryTexts).where(eq(t.countryTexts.locale, locale)).all(),
    ].map(({ place, locale: _, ...texts }) => [place, texts]),
  );
  const found = Object.fromEntries(
    common
      .filter(({ id }) => own.has(id))
      .map(({ id, capital, largestCity, texts: { place: _, locale: __, ...texts } }) => [
        codeOf(id),
        { capital, largestCity, ...texts, ...own.get(id) },
      ]),
  );
  return complete('place_texts', locale, PLACE_CODES[atlas], found) as PlaceTexts;
}

/** All wording of one atlas in one language. */
export function readTexts(db: Db, atlas: AtlasId, locale: Locale): DbTexts {
  const ids = <T extends typeof t.clues | typeof t.lookalikes | typeof t.stops | typeof t.sights | typeof t.holidays>(
    table: T,
  ) =>
    db
      .select({ id: table.id })
      .from(table)
      .where(eq(table.atlas, atlas))
      .all()
      .map((row) => row.id);
  /** The texts of one table, without those of the other atlas. */
  const texts = <T extends object>(what: string, own: string[], all: Record<string, T>) =>
    complete(what, locale, own, Object.fromEntries(Object.entries(all).filter(([id]) => own.includes(id))));

  const lookalikeIds = ids(t.lookalikes);
  const lookalikePlaces = db.select().from(t.lookalikePlaces).all();
  const lookalikePlaceTexts = db
    .select()
    .from(t.lookalikePlaceTexts)
    .where(eq(t.lookalikePlaceTexts.locale, locale))
    .all();
  complete(
    'lookalike_place_texts',
    locale,
    lookalikePlaces.map((row) => `${row.lookalike}/${row.place}`),
    Object.fromEntries(lookalikePlaceTexts.map((row) => [`${row.lookalike}/${row.place}`, row])),
  );

  const notes = db
    .select()
    .from(t.noteTexts)
    .where(and(eq(t.noteTexts.atlas, atlas), eq(t.noteTexts.locale, locale)))
    .orderBy(asc(t.noteTexts.position))
    .all();
  const notesOn = (topic: NoteTopic) =>
    notes.filter((note) => note.topic === topic).map(({ title, text }) => ({ title, text }));

  return {
    places: readPlaceTexts(db, atlas, locale),
    street: {
      clues: texts(
        'clue_texts',
        ids(t.clues),
        lookup(db.select().from(t.clueTexts).where(eq(t.clueTexts.locale, locale)).all(), 'clue'),
      ),
      lookalikes: Object.fromEntries(
        Object.entries(
          texts(
            'lookalike_texts',
            lookalikeIds,
            lookup(
              db.select().from(t.lookalikeTexts).where(eq(t.lookalikeTexts.locale, locale)).all(),
              'lookalike',
            ),
          ),
        ).map(([id, own]) => [
          id,
          {
            ...own,
            places: Object.fromEntries(
              lookalikePlaceTexts
                .filter((row) => row.lookalike === id)
                .map((row) => [codeOf(row.place), row.text]),
            ),
          },
        ]),
      ),
      order: notesOn('street-order'),
    },
    about: {
      sights: texts(
        'sight_texts',
        ids(t.sights),
        lookup(db.select().from(t.sightTexts).where(eq(t.sightTexts.locale, locale)).all(), 'sight'),
      ),
      stops: texts(
        'stop_texts',
        ids(t.stops),
        lookup(db.select().from(t.stopTexts).where(eq(t.stopTexts.locale, locale)).all(), 'stop'),
      ),
      holidays: Object.fromEntries(
        Object.entries(
          texts(
            'holiday_texts',
            ids(t.holidays),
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
        .where(and(eq(t.historyTexts.atlas, atlas), eq(t.historyTexts.locale, locale)))
        .orderBy(asc(t.historyTexts.year))
        .all(),
      mixups: db
        .select({ a: t.mixupTexts.a, b: t.mixupTexts.b, text: t.mixupTexts.text })
        .from(t.mixupTexts)
        .where(and(eq(t.mixupTexts.atlas, atlas), eq(t.mixupTexts.locale, locale)))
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
        .where(and(eq(t.questionTexts.atlas, atlas), eq(t.questionTexts.locale, locale)))
        .orderBy(asc(t.questionTexts.position))
        .all(),
      flag: notesOn('flag'),
      nature: notesOn('nature'),
      daily: notesOn('daily'),
    },
  };
}

export function readPhotos(db: Db, atlas: AtlasId): Partial<Record<PlaceCode, PhotoCredit>> {
  const captions = db.select().from(t.photoTexts).all();
  return Object.fromEntries(
    db
      .select({ id: t.photos.place, author: t.photos.author, license: t.photos.license, page: t.photos.page })
      .from(t.photos)
      .innerJoin(t.places, eq(t.places.id, t.photos.place))
      .where(eq(t.places.atlas, atlas))
      .orderBy(asc(t.photos.place))
      .all()
      .map(({ id, ...credit }) => {
        const own = captions.filter((row) => row.place === id);
        const caption = Object.fromEntries(own.map((row) => [row.locale, row.caption]));
        const missing = LOCALES.filter((locale) => !caption[locale]);
        if (missing.length) throw new Error(`Database: no ${missing.join(', ')} text in photo_texts for ${id}`);
        return [codeOf(id), { ...credit, file: id, caption: caption as PhotoCredit['caption'] }];
      }),
  );
}

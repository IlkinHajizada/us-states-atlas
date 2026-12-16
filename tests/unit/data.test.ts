import { describe, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import europeShapes from '@/atlases/europe/shapes.json';
import { STREET_SIGNS } from '@/atlases/europe/streetSigns';
import { ATLAS_IDS, type AtlasId, type PlaceCode } from '@/atlases/types';
import usShapes from '@/atlases/us/shapes.json';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/config/locales';
import { DB_FILE } from '@/db/connection';
import { getContent } from '@/i18n';
import { GAME_IDS, gamePath, PAGE_IDS, pagePath, placePath, SITE_PAGE_IDS, sitePath } from '@/i18n/routes';
import { licenseUrl } from '@/lib/license';
import { photoCodes, photoOf } from '@/lib/photos';

const atlasOf = (atlas: AtlasId) => getContent({ atlas, locale: DEFAULT_LOCALE }).atlas;
const us = atlasOf('us');
const europe = atlasOf('europe');
const state = (code: PlaceCode) => {
  const { state: facts } = us.places[code];
  if (!facts) throw new Error(`${code} has no state facts`);
  return facts;
};
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

describe('states', () => {
  test('totals match the published national figures', () => {
    const all = us.codes.map((code) => us.places[code]);
    expect(sum(all.map((s) => s.population)) + (us.district?.population ?? 0)).toBe(331_449_281); // 2020 Census
    expect(sum(us.codes.map((code) => state(code).electoralVotes)) + 3).toBe(538); // with Washington, D.C.
    expect(Math.abs(sum(all.map((s) => s.areaKm2)) + 177 - 9_833_517)).toBeLessThan(50); // rounding
  });

  test('admission order runs from 1 to 50 and follows the years', () => {
    const order = [...us.codes].sort((a, b) => state(a).admittedOrder - state(b).admittedOrder);
    expect(order.map((code) => state(code).admittedOrder)).toEqual(order.map((_, i) => i + 1));
    const years = order.map((code) => us.places[code].joinedYear ?? 0);
    expect(years).toEqual([...years].sort((a, b) => a - b));
  });

  test('22 states do not require a front plate', () => {
    expect(us.codes.filter((code) => !state(code).frontPlate)).toHaveLength(22);
  });

  test('every state has a road marker', () => {
    for (const code of us.codes) expect(existsSync(`public/shields/${code}.webp`), code).toBe(true);
  });
});

describe('countries', () => {
  const countries = europe.codes.map((code) => ({ code, ...europe.places[code] }));

  test('27 are in the European Union and 29 in the Schengen area', () => {
    expect(countries.filter((c) => c.joinedYear && !c.leftYear)).toHaveLength(27);
    expect(countries.filter((c) => c.country?.schengen)).toHaveLength(29);
  });

  test('the six founders joined first, and only the United Kingdom left', () => {
    const founders = countries.filter((c) => c.joinedYear === 1958).map((c) => c.code);
    expect(founders.sort()).toEqual(['BE', 'DE', 'FR', 'IT', 'LU', 'NL']);
    expect(countries.filter((c) => c.leftYear).map((c) => c.code)).toEqual(['GB']);
  });

  test('traffic keeps left only on the islands that were British', () => {
    const left = countries.filter((c) => c.country?.drivesLeft).map((c) => c.code);
    expect(left.sort()).toEqual(['CY', 'GB', 'IE', 'MT']);
  });

  test('codes of cars and websites are not repeated', () => {
    for (const field of ['vehicleCode', 'domain'] as const) {
      const values = countries.map((c) => c.country?.[field]).filter(Boolean);
      expect(new Set(values).size, field).toBe(values.length);
    }
    expect(countries.filter((c) => !c.country?.domain).map((c) => c.code)).toEqual(['XK']);
  });

  test('every country has a street sign', () => {
    expect(Object.keys(STREET_SIGNS).sort()).toEqual([...europe.codes].sort());
  });
});

describe.each(ATLAS_IDS)('%s', (id) => {
  const atlas = atlasOf(id);
  const { codes, map, places } = atlas;

  test('has 50 places with unique names, slugs and capitals', () => {
    expect(codes).toHaveLength(50);
    expect(Object.keys(places).sort()).toEqual([...codes].sort());
    for (const field of ['name', 'slug', 'capital'] as const) {
      expect(new Set(codes.map((code) => places[code][field])).size, field).toBe(50);
    }
  });

  test('everything on the map has geometry and an outline', () => {
    const onMap = [...codes, ...(atlas.district ? [atlas.district.code] : [])].sort();
    const shapes = Object.keys(id === 'us' ? usShapes : europeShapes).filter((key) => key !== 'land');
    expect([...map.codes].sort()).toEqual(onMap);
    expect(shapes.sort()).toEqual(onMap);
  });

  test('borders are mutual, and only islands and Alaska have none', () => {
    for (const code of map.codes) {
      for (const other of map.shapes[code].neighbors) expect(map.shapes[other].neighbors).toContain(code);
    }
    const alone = codes.filter((code) => !map.shapes[code].neighbors.length);
    expect(alone.sort()).toEqual(id === 'us' ? ['AK', 'HI'] : ['CY', 'IS', 'MT']);
  });

  test('every capital lies inside its place’s box', () => {
    for (const code of codes) {
      const [left, top, right, bottom] = map.shapes[code].box;
      const [x, y] = places[code].capitalPoint;
      expect(x >= left - 2 && x <= right + 2 && y >= top - 2 && y <= bottom + 2, code).toBe(true);
    }
  });

  test('landmarks, callouts and labels are on the map', () => {
    const [x, y, w, h] = map.home;
    const points = [
      ...atlas.sights.map((s) => s.point),
      ...Object.values(map.callouts).map((c) => c.at),
      ...Object.values(map.labelAt),
    ];
    for (const [px, py] of points) expect(px > x && px < x + w && py > y && py < y + h).toBe(true);
    expect(atlas.sights.length).toBeGreaterThan(8);
  });

  test('the learning route visits every place once', () => {
    expect(atlas.stops.flatMap((stop) => stop.places).sort()).toEqual([...codes].sort());
  });

  test('street clues: drawings exist, no place is listed twice, every place can be asked about', () => {
    for (const clue of atlas.clues) {
      if (clue.sketch) expect(atlas.sketches[clue.sketch], clue.id).toBeTruthy();
      const all = [...clue.places, ...clue.sometimes];
      expect(new Set(all).size, clue.id).toBe(all.length);
      expect(atlas.clueGroups, clue.id).toContain(clue.group);
    }
    for (const code of codes) {
      expect(atlas.clues.filter((c) => c.places.includes(code)).length, code).toBeGreaterThan(1);
    }
  });

  test('every place has a photo with a credit for its licence', () => {
    expect([...photoCodes(id)].sort()).toEqual([...codes].sort());
    for (const code of codes) {
      const { author = '', license = '', page = '' } = photoOf(id, code) ?? {};
      expect(author && page.startsWith('https://commons.wikimedia.org/wiki/File:'), code).toBeTruthy();
      if (license !== 'Public domain') expect(licenseUrl(license), code).toBeTruthy();
    }
  });

  describe.each(LOCALES)('in %s', (locale) => {
    const edition = { atlas: id, locale };

    // Facts and their wording are matched when the database is read; lists have no facts to match.
    test('lists are as long as in the other languages', () => {
      const lengths = (of: Locale) => {
        const { about, street } = getContent({ atlas: id, locale: of });
        const { history, mixups, civics, flag, nature, daily } = about;
        return [history, mixups, civics, flag, nature, daily, street.order].map((list) => list.length);
      };
      expect(lengths(locale)).toEqual(lengths(DEFAULT_LOCALE));
      expect(Math.min(...lengths(locale))).toBeGreaterThan(0);
    });

    test('quiz questions have three different wrong answers', () => {
      for (const { question, answer, wrong } of getContent(edition).about.civics) {
        expect(new Set([answer, ...wrong]).size, question).toBe(4);
      }
    });

    test('regions, time zones and clue groups have names', () => {
      const { ui } = getContent(edition);
      expect(Object.keys(ui.regions).sort()).toEqual([...atlas.regions].sort());
      expect(Object.keys(ui.zones).sort()).toEqual([...atlas.timeZones].sort());
      expect(Object.keys(ui.street.groups).sort()).toEqual([...atlas.clueGroups].sort());
    });
  });
});

test.each(LOCALES)('paths in %s are unique and end with a slash', (locale) => {
  const paths = [
    ...SITE_PAGE_IDS.map((id) => sitePath(locale, id)),
    ...ATLAS_IDS.flatMap((atlas) => {
      const edition = { atlas, locale };
      const { codes, places } = atlasOf(atlas);
      return [
        ...PAGE_IDS.map((id) => pagePath(edition, id)),
        ...GAME_IDS.map((id) => gamePath(edition, id)),
        ...codes.map((code) => placePath(edition, places[code])),
      ];
    }),
  ];
  expect(new Set(paths).size).toBe(paths.length);
  for (const path of paths) expect(path).toMatch(/^\/([a-z0-9-]+\/)*$/);
});

describe('database', () => {
  const client = new Database(DB_FILE, { readonly: true });
  const tables = (db: Database.Database) =>
    db.prepare("select name, sql from sqlite_master where name not like 'sqlite_%' order by name").all();

  test('is intact', () => {
    expect(client.pragma('integrity_check', { simple: true })).toBe('ok');
    expect(client.pragma('foreign_key_check')).toEqual([]);
  });

  test('has the tables its migrations create', () => {
    const fresh = new Database(':memory:');
    migrate(drizzle({ client: fresh }), { migrationsFolder: 'db/migrations' });
    expect(tables(client)).toEqual(tables(fresh));
  });
});

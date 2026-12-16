import { describe, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { CLUES, LOOKALIKES } from '@/data/clues';
import photos from '@/data/photos.json';
import shapes from '@/data/shapes.json';
import { SKETCHES } from '@/data/sketches';
import { STOPS } from '@/data/regions';
import { CODES, DC, STATES } from '@/data/states';
import { LOCALES } from '@/config/locales';
import { getContent } from '@/i18n';
import { GAME_IDS, gamePath, PAGE_IDS, pagePath, statePath } from '@/i18n/routes';
import { GEO, MAP_CODES } from '@/lib/geo';
import { licenseUrl } from '@/lib/license';

const sum = (field: 'population' | 'areaKm2' | 'electoralVotes') =>
  CODES.reduce((total, code) => total + STATES[code][field], 0);

describe('state facts', () => {
  test('there are 50 states with unique names, slugs and capitals', () => {
    expect(CODES).toHaveLength(50);
    for (const field of ['name', 'slug', 'capital'] as const) {
      expect(new Set(CODES.map((code) => STATES[code][field])).size).toBe(50);
    }
  });

  test('totals match the published national figures', () => {
    expect(sum('population') + DC.population).toBe(331_449_281); // 2020 Census
    expect(sum('electoralVotes') + DC.electoralVotes).toBe(538);
    expect(Math.abs(sum('areaKm2') + 177 - 9_833_517)).toBeLessThan(50); // rounding
  });

  test('admission order runs from 1 to 50 and follows the years', () => {
    const order = [...CODES].sort((a, b) => STATES[a].admittedOrder - STATES[b].admittedOrder);
    expect(order.map((code) => STATES[code].admittedOrder)).toEqual(order.map((_, i) => i + 1));
    const years = order.map((code) => STATES[code].admittedYear);
    expect(years).toEqual([...years].sort((a, b) => a - b));
  });

  test('22 states do not require a front plate', () => {
    expect(CODES.filter((code) => !STATES[code].frontPlate)).toHaveLength(22);
  });
});

describe('map', () => {
  test('every state and DC has geometry and an outline', () => {
    expect([...MAP_CODES].sort()).toEqual([...CODES, 'DC'].sort());
    expect(Object.keys(shapes).sort()).toEqual([...MAP_CODES].sort());
  });

  test('borders are mutual, and only Alaska and Hawaii have none', () => {
    for (const code of MAP_CODES) {
      for (const other of GEO[code].neighbors) expect(GEO[other].neighbors).toContain(code);
    }
    expect(CODES.filter((code) => !GEO[code].neighbors.length)).toEqual(['AK', 'HI']);
  });

  test('every capital lies inside its state’s box', () => {
    for (const code of CODES) {
      const [left, top, right, bottom] = GEO[code].box;
      const [x, y] = GEO[code].capital;
      expect(x >= left - 2 && x <= right + 2 && y >= top - 2 && y <= bottom + 2, code).toBe(true);
    }
  });
});

test('the learning route visits every state once', () => {
  expect(STOPS.flatMap((stop) => [...stop.states]).sort()).toEqual([...CODES].sort());
});

describe('street clues', () => {
  test('ids are unique, drawings exist and no state is listed twice', () => {
    expect(new Set(CLUES.map((c) => c.id)).size).toBe(CLUES.length);
    for (const clue of CLUES) {
      if (clue.sketch) expect(SKETCHES[clue.sketch], clue.id).toBeTruthy();
      const all = [...clue.states, ...(clue.sometimes ?? [])];
      expect(new Set(all).size, clue.id).toBe(all.length);
    }
  });

  test('every comparison explains each of its states', () => {
    for (const locale of LOCALES) {
      const texts = getContent(locale).street.lookalikes;
      for (const { id, states } of LOOKALIKES) {
        expect(Object.keys(texts[id].states).sort()).toEqual([...states].sort());
      }
    }
  });
});

describe.each(LOCALES)('content in %s', (locale) => {
  test('quiz questions have three different wrong answers', () => {
    for (const { question, answer, wrong } of getContent(locale).about.civics) {
      expect(new Set([answer, ...wrong]).size, question).toBe(4);
    }
  });

  test('paths are unique and end with a slash', () => {
    const paths = [
      ...PAGE_IDS.map((id) => pagePath(locale, id)),
      ...GAME_IDS.map((id) => gamePath(locale, id)),
      ...CODES.map((code) => statePath(locale, code)),
    ];
    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths) expect(path).toMatch(/^\/([a-z0-9-]+\/)*$/);
  });
});

test('every state has a road marker and a photo with a credit for its licence', () => {
  expect(Object.keys(photos).sort()).toEqual([...CODES].sort());
  for (const code of CODES) {
    expect(existsSync(`public/shields/${code}.webp`), code).toBe(true);
    expect(existsSync(`src/assets/photos/${code}.jpg`), code).toBe(true);
    const { author, license, page, caption } = photos[code];
    expect(
      author && caption.az && page.startsWith('https://commons.wikimedia.org/wiki/File:'),
      code,
    ).toBeTruthy();
    if (license !== 'Public domain') expect(licenseUrl(license), code).toBeTruthy();
  }
});

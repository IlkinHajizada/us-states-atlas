import { describe, expect, test } from 'vitest';
import { getContent } from '@/i18n';
import { clampView, fitPlaces, zoomView } from '@/lib/geo';
import { borderDistance, shortestPath } from '@/lib/graph';
import { holidayDate, upcomingHolidays } from '@/lib/holidays';
import { codesByName } from '@/lib/names';
import { parseProgress, type Progress } from '@/lib/progress';
import { buildQuiz, placeQuestion, poolPlaces, scoreGuess, stopQuiz } from '@/lib/quiz';
import { findPlace, matchPlaceName } from '@/lib/search';
import { cluesOf, matchPlaces, quizClues } from '@/lib/street';

const az = getContent({ atlas: 'us', locale: 'az' });
const { atlas: us, ui } = az;
const { codes: CODES, map } = us;
const europe = getContent({ atlas: 'europe', locale: 'az' });
const EMPTY: Progress = { places: {}, stops: [], best: {} };

describe('search', () => {
  test.each([
    ['tx', 'TX'],
    ['Texas', 'TX'],
    ['Nyu-York', 'NY'],
    ['vaşinqton', 'WA'],
    ['Albany', 'NY'],
    ['Las Vegas', 'NV'],
    ['calif', 'CA'],
  ])('%s → %s', (query, code) => expect(findPlace(query, az)).toBe(code));

  test.each([
    ['ru', 'Нью-Йорк', 'NY'],
    ['ru', 'техас', 'TX'],
    ['tr', 'Kaliforniya', 'CA'],
    ['en', 'new mexico', 'NM'],
  ] as const)('%s: %s → %s', (locale, query, code) =>
    expect(findPlace(query, getContent({ atlas: 'us', locale }))).toBe(code),
  );

  test('waits for more letters when several states fit', () => {
    expect(findPlace('new', az)).toBeUndefined();
    expect(findPlace('t', az)).toBeUndefined();
  });

  test('typing game: Kansas does not match inside Arkansas, Virginia inside West Virginia', () => {
    expect(matchPlaceName('kansas', az)).toBe('KS');
    expect(matchPlaceName('west virginia', az)).toBe('WV');
    expect(matchPlaceName('west', az)).toBeUndefined();
  });
});

describe('borders', () => {
  test('finds a shortest way', () => {
    expect(shortestPath(us, 'CA', 'UT')).toHaveLength(3);
    expect(borderDistance(us, 'ME', 'WA')).toBe(11);
    expect(borderDistance(us, 'TX', 'TX')).toBe(0);
  });
  test('there is no way to Hawaii by land', () => expect(shortestPath(us, 'CA', 'HI')).toBeNull());
});

describe('map view', () => {
  test('never leaves the map', () => {
    expect(clampView(map.home, [-500, -500, 300, 178])).toEqual([map.home[0], map.home[1], 300, 178]);
    expect(zoomView(map.home, map.home, 5)).toEqual([...map.home]);
  });
  test('shows the states it is asked to fit', () => {
    const [x, y, w, h] = fitPlaces(map, ['RI']);
    expect(x < 899 && x + w > 913 && y < 176 && y + h > 196).toBe(true);
  });
});

describe('quiz', () => {
  test('options contain exactly one right answer and no repeats', () => {
    for (const code of CODES) {
      for (const kind of ['name', 'capital', 'shape'] as const) {
        const question = placeQuestion(az, kind, code);
        if (!('options' in question)) throw new Error('no options');
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options.map((o) => o.label)).size).toBe(4);
        expect(question.options.filter((o) => o.correct)).toHaveLength(1);
      }
    }
  });

  test('a capital question offers the largest city as the trap', () => {
    const question = placeQuestion(az, 'capital', 'NY');
    expect('options' in question && question.options.map((o) => o.label)).toContain('New York City');
  });

  test('asks about unknown states first', () => {
    const known = CODES.slice(0, 40);
    const progress = {
      ...EMPTY,
      places: Object.fromEntries(known.map((c) => [c, { place: true, capital: true }])),
    };
    const quiz = buildQuiz(az, 'find', { count: 10, pool: CODES, progress, photos: new Set() });
    expect(quiz.map((q) => 'place' in q && q.place).sort()).toEqual(CODES.slice(40).sort());
    expect(poolPlaces(us, 'weak', progress)).toHaveLength(10);
  });

  test('street questions only use photos that exist and clues that tell something', () => {
    const photos = new Set(['TX'] as const);
    const quiz = buildQuiz(az, 'street', { count: 99, pool: CODES, progress: EMPTY, photos });
    expect(quiz).toHaveLength(50);
    for (const q of quiz) {
      if (q.kind !== 'street') throw new Error(q.kind);
      if (q.cue === 'photo') expect(q.place).toBe('TX');
      if (q.cue === 'clue') expect(quizClues(us, q.place)).toContain(q.clue);
    }
  });

  test('a stop test asks for the place and the capital of each state', () =>
    expect(stopQuiz(az, 'southwest')).toHaveLength(8));

  test('a street guess is scored by distance', () => {
    const score = (guess: 'UT' | 'NV' | 'CA' | 'ME') =>
      scoreGuess(us, guess, { kind: 'street', place: 'UT', cue: 'marker' }).points;
    expect([score('UT'), score('NV'), score('CA'), score('ME')]).toEqual([100, 50, 20, 0]);
    expect(scoreGuess(us, 'WI', { kind: 'street', place: 'MI', cue: 'clue', clue: 'wiplate' }).points).toBe(
      100,
    );
  });
  test('civics questions fit the quiz', () => {
    const quiz = buildQuiz(az, 'civics', { count: 5, pool: [], progress: EMPTY, photos: new Set() });
    expect(quiz).toHaveLength(5);
  });
});

describe('street clues', () => {
  test('one unique clue leaves one state', () => {
    const { places: found, complete } = matchPlaces(us, ['capole', 'blackstripe']);
    expect(complete).toBe(true);
    expect(found[0]).toEqual({ code: 'CA', typical: true });
  });
  test('says so when no state fits everything', () => {
    const match = matchPlaces(us, ['saguaro', 'mnpost']);
    expect(match.complete).toBe(false);
    expect(match.places.map((s) => s.code).sort()).toEqual(['AZ', 'MN']);
  });
  test('puts the most telling clue first', () => expect(cluesOf(us, 'UT')[0]?.strength).toBe('unique'));
});

describe('holidays', () => {
  const day = (d: Date) => [d.getMonth() + 1, d.getDate()];
  test('moving dates', () => {
    expect(day(holidayDate(2026, { month: 11, weekday: 4, nth: 4 }))).toEqual([11, 26]);
    expect(day(holidayDate(2026, { month: 5, weekday: 1, nth: -1 }))).toEqual([5, 25]);
    expect(day(holidayDate(2027, { month: 1, weekday: 1, nth: 3 }))).toEqual([1, 18]);
  });
  test('rolls over to the next year', () => {
    const { list, daysLeft } = upcomingHolidays(us.holidays, new Date(2026, 11, 26));
    expect(list[0]?.id).toBe('new-year');
    expect(daysLeft).toBe(6);
  });
});

describe('progress', () => {
  test('survives broken or foreign data', () => {
    expect(parseProgress('us', null)).toEqual(EMPTY);
    expect(parseProgress('us', '{oops')).toEqual(EMPTY);
    expect(parseProgress('us', '[]')).toEqual(EMPTY);
    expect(
      parseProgress('us', '{"states":{"TX":{"place":true},"XX":{}},"best":{"find":"a","name":80}}'),
    ).toEqual({
      places: { TX: { place: true, capital: false } },
      stops: [],
      best: { name: 80 },
    });
  });
});

test('Azerbaijani number formats', () => {
  expect(ui.format.digits(39538223)).toBe('39 538 223');
  expect(ui.format.decimal(2.5)).toBe('2,5');
  expect([1, 3, 6, 9, 10, 20, 30, 40, 50].map(ui.format.ordinal)).toEqual([
    '1-ci', '3-cü', '6-cı', '9-cu', '10-cu', '20-ci', '30-cu', '40-cı', '50-ci',
  ]); // prettier-ignore
  expect(ui.place.compareArea(us.places.RI.areaKm2)).toBe('Azərbaycandan 21,6 dəfə kiçikdir.');
});

test('English and Russian number formats', () => {
  const en = getContent({ atlas: 'us', locale: 'en' }).ui.format;
  expect([1, 2, 3, 11, 12, 13, 21, 50].map(en.ordinal)).toEqual([
    '1st', '2nd', '3rd', '11th', '12th', '13th', '21st', '50th',
  ]); // prettier-ignore
  expect(en.digits(39538223)).toBe('39,538,223');
  const ru = getContent({ atlas: 'us', locale: 'ru' }).ui.street;
  expect([1, 2, 5, 11, 21].map(ru.matches)).toEqual([
    expect.stringContaining('1 штат'),
    expect.stringContaining('2 штата'),
    expect.stringContaining('5 штатов'),
    expect.stringContaining('11 штатов'),
    expect.stringContaining('21 штат'),
  ]);
});

describe('the atlas of Europe', () => {
  test('names are in the order of the alphabet', () => {
    const names = codesByName(europe).map((code) => europe.places[code].name);
    expect(names.slice(0, 4)).toEqual(['Albaniya', 'Almaniya', 'Andorra', 'Avstriya']);
    expect(names.slice(-5)).toEqual(['Şimali Makedoniya', 'Türkiyə', 'Ukrayna', 'Vatikan', 'Yunanıstan']);
    expect(names.indexOf('Xorvatiya')).toBeLessThan(names.indexOf('İrlandiya'));
  });

  test.each([
    ['Almaniya', 'DE'],
    ['germany', 'DE'],
    ['çexiya', 'CZ'],
    ['Oslo', 'NO'],
    ['hollandiya', 'NL'],
  ])('%s → %s', (query, code) => expect(findPlace(query, europe)).toBe(code));

  test('codes mean its own places', () => {
    expect(europe.atlas.places.GE.name).toBe('Georgia');
    expect(us.places.GA.name).toBe('Georgia');
    expect(parseProgress('europe', '{"places":{"TX":{"place":true},"DE":{"place":true}}}').places).toEqual({
      DE: { place: true, capital: false },
    });
  });

  test('knows the way over land', () => {
    expect(shortestPath(europe.atlas, 'PT', 'PL')).toHaveLength(5);
    expect(shortestPath(europe.atlas, 'IE', 'FR')).toBeNull();
    expect(borderDistance(europe.atlas, 'NO', 'RU')).toBe(1);
  });

  test('a country is not compared with itself', () => {
    expect(ui.place.compareArea(europe.atlas.places.AZ.areaKm2)).toBe('');
    expect(ui.format.area(europe.atlas.places.VA.areaKm2)).toBe('0,44 km²');
  });
});

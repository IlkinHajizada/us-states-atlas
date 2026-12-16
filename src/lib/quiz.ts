import type { Atlas, ClueId, PlaceCode, RegionId, StopId } from '@/atlases/types';
import type { Content } from '@/i18n/types';
import { sizeOf } from './geo';
import { borderDistance, neighborsOf } from './graph';
import { nameOf } from './names';
import { hasSkill, ownsPlate, type Progress } from './progress';
import { shuffle, type Rng } from './random';
import { clueById, quizClues } from './street';

export interface Option {
  label: string;
  correct: boolean;
}

export type Question =
  | { kind: 'find'; place: PlaceCode }
  | { kind: 'name' | 'capital' | 'shape'; place: PlaceCode; options: Option[] }
  | { kind: 'civics'; text: string; note: string; options: Option[] }
  | { kind: 'street'; place: PlaceCode; cue: 'photo' | 'marker' }
  | { kind: 'street'; place: PlaceCode; cue: 'clue'; clue: ClueId };

export type PlaceQuestionKind = 'find' | 'name' | 'capital' | 'shape';
export type QuizId = PlaceQuestionKind | 'mixed' | 'civics' | 'street';

/** Which places to ask about. */
export type Pool = 'all' | 'weak' | RegionId | `stop:${StopId}`;

export function poolPlaces({ id, codes, places, stops }: Atlas, pool: Pool, progress: Progress) {
  if (pool === 'all') return codes;
  if (pool === 'weak') {
    const weak = codes.filter((code) => !ownsPlate(progress, code));
    return weak.length ? weak : codes;
  }
  if (!pool.startsWith('stop:')) return codes.filter((code) => places[code].region === pool);
  const stop = stops.find((s) => `stop:${s.id}` === pool);
  if (!stop) throw new Error(`No ${pool} in the ${id} atlas`);
  return stop.places;
}

/** Wrong answers that make sense: neighbours first, then the same region, then the rest. */
export function distractors(atlas: Atlas, code: PlaceCode, rng: Rng = Math.random): PlaceCode[] {
  const near = neighborsOf(atlas, code);
  const others = atlas.codes.filter((c) => c !== code && !near.includes(c));
  const sameRegion = (c: PlaceCode) => atlas.places[c].region === atlas.places[code].region;
  return [
    ...shuffle(near, rng),
    ...shuffle(others.filter(sameRegion), rng),
    ...shuffle(
      others.filter((c) => !sameRegion(c)),
      rng,
    ),
  ];
}

const toOptions = (correct: string, wrong: string[], rng: Rng): Option[] =>
  shuffle([{ label: correct, correct: true }, ...wrong.map((label) => ({ label, correct: false }))], rng);

/** The outline of Vatican City is a dot even on the most detailed map. */
const hasShape = ({ map }: Atlas, code: PlaceCode) => Math.max(...sizeOf(map, code)) > 0.5;

export function placeQuestion(
  content: Content,
  kind: PlaceQuestionKind,
  place: PlaceCode,
  rng: Rng = Math.random,
): Question {
  const { atlas, places: texts } = content;
  if (kind === 'shape' && !hasShape(atlas, place)) kind = 'name';
  if (kind === 'find') return { kind, place };
  const near = distractors(atlas, place, rng);
  if (kind === 'capital') {
    const { capital, largestCity } = texts[place];
    // The largest city is the classic trap, so it always comes first among the wrong answers.
    const wrong = [...new Set([largestCity, ...near.map((c) => texts[c].capital)])].filter(
      (c) => c !== capital,
    );
    return { kind, place, options: toOptions(capital, wrong.slice(0, 3), rng) };
  }
  const pick = kind === 'shape' ? shuffle(near.slice(0, 8), rng) : near;
  const wrong = pick.slice(0, 3).map((c) => nameOf(content, c));
  return { kind, place, options: toOptions(nameOf(content, place), wrong, rng) };
}

/** Picks places, preferring the ones that are not known yet. */
function pickPlaces(pool: readonly PlaceCode[], count: number, p: Progress, rng: Rng): PlaceCode[] {
  const weight = new Map(
    pool.map((c) => [c, (+hasSkill(p, c, 'place') + +hasSkill(p, c, 'capital')) / 2 + rng()]),
  );
  const ordered = [...pool].sort((a, b) => (weight.get(a) ?? 0) - (weight.get(b) ?? 0));
  return shuffle(ordered.slice(0, count), rng);
}

const MIXED: PlaceQuestionKind[] = ['find', 'capital', 'name', 'shape'];

export function buildQuiz(
  content: Content,
  quiz: QuizId,
  options: {
    count: number;
    pool: readonly PlaceCode[];
    progress: Progress;
    /** Places that have a photo. */
    photos: ReadonlySet<PlaceCode>;
    rng?: Rng;
  },
): Question[] {
  const { count, pool, progress, photos, rng = Math.random } = options;
  if (quiz === 'civics') {
    return shuffle(content.about.civics, rng)
      .slice(0, count)
      .map((q) => ({
        kind: 'civics',
        text: q.question,
        note: q.note,
        options: toOptions(q.answer, q.wrong, rng),
      }));
  }
  const places = pickPlaces(pool, count, progress, rng);
  if (quiz === 'street')
    return places.map((place, i) => streetQuestion(content.atlas, place, i, photos, rng));
  return places.map((place, i) =>
    placeQuestion(content, quiz === 'mixed' ? (MIXED[i % 4] as PlaceQuestionKind) : quiz, place, rng),
  );
}

function streetQuestion(
  atlas: Atlas,
  place: PlaceCode,
  index: number,
  photos: ReadonlySet<PlaceCode>,
  rng: Rng,
): Question {
  const clues = quizClues(atlas, place);
  const cues = [photos.has(place) && 'photo', 'marker', clues.length && 'clue'].filter(Boolean);
  const cue = cues[index % cues.length] as 'photo' | 'marker' | 'clue';
  if (cue !== 'clue') return { kind: 'street', place, cue };
  return { kind: 'street', place, cue, clue: shuffle(clues, rng)[0] as ClueId };
}

/** The test at the end of a learning stop: where each place is and what its capital is. */
export const stopQuiz = (content: Content, stop: StopId, rng: Rng = Math.random): Question[] =>
  shuffle(
    (content.atlas.stops.find((s) => s.id === stop)?.places ?? []).flatMap((code) => [
      placeQuestion(content, 'find', code, rng),
      placeQuestion(content, 'capital', code, rng),
    ]),
    rng,
  );

export const PASS_PERCENT = 80;

/** Points for a guess in the street game: exact, next door, two borders away. */
export function scoreGuess(atlas: Atlas, guess: PlaceCode, question: Extract<Question, { kind: 'street' }>) {
  const answers: readonly PlaceCode[] =
    question.cue === 'clue' ? clueById(atlas, question.clue).places : [question.place];
  const distance = Math.min(...answers.map((code) => borderDistance(atlas, guess, code)));
  const points = distance === 0 ? 100 : distance === 1 ? 50 : distance === 2 ? 20 : 0;
  return { answers, distance, points };
}

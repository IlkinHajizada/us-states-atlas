import { CLUES, type ClueId } from '@/data/clues';
import { STOPS, type StopId } from '@/data/regions';
import { CODES, STATES } from '@/data/states';
import type { RegionId, StateCode } from '@/data/types';
import type { CivicsQuestion } from '@/i18n/types';
import { borderDistance, neighborsOf } from './graph';
import { hasSkill, ownsPlate, type Progress } from './progress';
import { shuffle, type Rng } from './random';
import { clueById, quizClues } from './street';

export interface Option {
  label: string;
  correct: boolean;
}

export type Question =
  | { kind: 'find'; state: StateCode }
  | { kind: 'name' | 'capital' | 'shape'; state: StateCode; options: Option[] }
  | { kind: 'civics'; text: string; note: string; options: Option[] }
  | { kind: 'street'; state: StateCode; cue: 'photo' | 'marker' }
  | { kind: 'street'; state: StateCode; cue: 'clue'; clue: ClueId };

export type StateQuestionKind = 'find' | 'name' | 'capital' | 'shape';
export type QuizId = StateQuestionKind | 'mixed' | 'civics' | 'street';

/** Which states to ask about. */
export type Pool = 'all' | 'weak' | RegionId | StopId;

export function poolStates(pool: Pool, progress: Progress): readonly StateCode[] {
  if (pool === 'all') return CODES;
  if (pool === 'weak') {
    const weak = CODES.filter((code) => !ownsPlate(progress, code));
    return weak.length ? weak : CODES;
  }
  return STOPS.find((stop) => stop.id === pool)?.states ?? CODES.filter((c) => STATES[c].region === pool);
}

/** Wrong answers that make sense: neighbours first, then the same region, then the rest. */
export function distractors(code: StateCode, rng: Rng = Math.random): StateCode[] {
  const near = neighborsOf(code);
  const others = CODES.filter((c) => c !== code && !near.includes(c));
  const { region } = STATES[code];
  return [
    ...shuffle(near, rng),
    ...shuffle(
      others.filter((c) => STATES[c].region === region),
      rng,
    ),
    ...shuffle(
      others.filter((c) => STATES[c].region !== region),
      rng,
    ),
  ];
}

const toOptions = (correct: string, wrong: string[], rng: Rng): Option[] =>
  shuffle([{ label: correct, correct: true }, ...wrong.map((label) => ({ label, correct: false }))], rng);

export function stateQuestion(kind: StateQuestionKind, state: StateCode, rng: Rng = Math.random): Question {
  if (kind === 'find') return { kind, state };
  const { name, capital, largestCity } = STATES[state];
  const near = distractors(state, rng);
  if (kind === 'capital') {
    // The largest city is the classic trap, so it always comes first among the wrong answers.
    const wrong = [...new Set([largestCity, ...near.map((c) => STATES[c].capital)])].filter(
      (c) => c !== capital,
    );
    return { kind, state, options: toOptions(capital, wrong.slice(0, 3), rng) };
  }
  const pick = kind === 'shape' ? shuffle(near.slice(0, 8), rng) : near;
  return {
    kind,
    state,
    options: toOptions(
      name,
      pick.slice(0, 3).map((c) => STATES[c].name),
      rng,
    ),
  };
}

/** Picks states, preferring the ones that are not known yet. */
function pickStates(pool: readonly StateCode[], count: number, p: Progress, rng: Rng): StateCode[] {
  const weight = new Map(
    pool.map((c) => [c, (+hasSkill(p, c, 'place') + +hasSkill(p, c, 'capital')) / 2 + rng()]),
  );
  const ordered = [...pool].sort((a, b) => (weight.get(a) ?? 0) - (weight.get(b) ?? 0));
  return shuffle(ordered.slice(0, count), rng);
}

const MIXED: StateQuestionKind[] = ['find', 'capital', 'name', 'shape'];

export function buildQuiz(
  quiz: QuizId,
  options: {
    count: number;
    pool: readonly StateCode[];
    progress: Progress;
    civics: readonly CivicsQuestion[];
    /** States that have a photo. */
    photos: ReadonlySet<StateCode>;
    rng?: Rng;
  },
): Question[] {
  const { count, pool, progress, civics, photos, rng = Math.random } = options;
  if (quiz === 'civics') {
    return shuffle(civics, rng)
      .slice(0, count)
      .map((q) => ({
        kind: 'civics',
        text: q.question,
        note: q.note,
        options: toOptions(q.answer, q.wrong, rng),
      }));
  }
  const states = pickStates(pool, count, progress, rng);
  if (quiz === 'street') return states.map((state, i) => streetQuestion(state, i, photos, rng));
  return states.map((state, i) =>
    stateQuestion(quiz === 'mixed' ? (MIXED[i % 4] as StateQuestionKind) : quiz, state, rng),
  );
}

function streetQuestion(state: StateCode, index: number, photos: ReadonlySet<StateCode>, rng: Rng): Question {
  const clues = quizClues(state);
  const cues = [photos.has(state) && 'photo', 'marker', clues.length && 'clue'].filter(Boolean);
  const cue = cues[index % cues.length] as 'photo' | 'marker' | 'clue';
  if (cue !== 'clue') return { kind: 'street', state, cue };
  return { kind: 'street', state, cue, clue: shuffle(clues, rng)[0] as ClueId };
}

/** The test at the end of a learning stop: place and capital of each state. */
export const stopQuiz = (stop: StopId, rng: Rng = Math.random): Question[] =>
  shuffle(
    (STOPS.find((s) => s.id === stop)?.states ?? []).flatMap((code) => [
      stateQuestion('find', code, rng),
      stateQuestion('capital', code, rng),
    ]),
    rng,
  );

export const PASS_PERCENT = 80;

/** Points for a guess in the street game: exact, next door, two borders away. */
export function scoreGuess(guess: StateCode, question: Extract<Question, { kind: 'street' }>) {
  const answers: readonly StateCode[] =
    question.cue === 'clue' ? clueById(question.clue).states : [question.state];
  const distance = Math.min(...answers.map((code) => borderDistance(guess, code)));
  const points = distance === 0 ? 100 : distance === 1 ? 50 : distance === 2 ? 20 : 0;
  return { answers, distance, points };
}

export const CLUE_COUNT = CLUES.length;

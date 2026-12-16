import { CLUES, type Clue, type ClueId } from '@/data/clues';
import { CODES } from '@/data/states';
import type { StateCode } from '@/data/types';

type StreetClue = Clue & { id: ClueId };
export type Strength = 'unique' | 'strong' | 'typical' | 'sometimes';

const CLUE_BY_ID = new Map(CLUES.map((clue) => [clue.id, clue]));
export const clueById = (id: ClueId): StreetClue => CLUE_BY_ID.get(id) as StreetClue;

/** How many states a clue leaves open; "sometimes" states count half. */
export const spread = (clue: Clue) => clue.states.length + (clue.sometimes?.length ?? 0) / 2;

function strengthOf(clue: Clue): Strength {
  const open = spread(clue);
  return open === 1 ? 'unique' : open <= 3.5 ? 'strong' : 'typical';
}

/** A state's clues, the most telling first. Front-plate rules are shown separately. */
export function cluesOf(code: StateCode): { clue: StreetClue; strength: Strength }[] {
  const own = CLUES.filter((c) => c.states.includes(code) && c.id !== 'front' && c.id !== 'nofront')
    .sort((a, b) => spread(a) - spread(b))
    .map((clue) => ({ clue, strength: strengthOf(clue) }));
  const rare = CLUES.filter((c) => c.sometimes?.includes(code)).map((clue) => ({
    clue,
    strength: 'sometimes' as const,
  }));
  return [...own, ...rare];
}

/** The clues worth showing on a state's card: typical ones, topped up with "sometimes" to four. */
export function topClues(code: StateCode, max: number) {
  const all = cluesOf(code);
  const typical = all.filter((c) => c.strength !== 'sometimes');
  const rare = all.filter((c) => c.strength === 'sometimes');
  return [...typical, ...rare.slice(0, Math.max(0, 4 - typical.length))].slice(0, max);
}

/** Clues that work as a quiz question on their own. */
export const quizClues = (code: StateCode) =>
  cluesOf(code)
    .filter(({ clue, strength }) => strength !== 'sometimes' && spread(clue) <= 4 && clue.group !== 'stores')
    .slice(0, 3)
    .map(({ clue }) => clue.id);

export interface Match {
  /** States that fit every clue, or the closest ones when none does. */
  states: { code: StateCode; typical: boolean }[];
  complete: boolean;
  /** How many of the chosen clues the listed states fit. */
  hits: number;
}

/** Narrows the map down to the states that fit the clues seen on the street. */
export function matchStates(ids: readonly ClueId[]): Match {
  if (!ids.length) return { states: [], complete: false, hits: 0 };
  const clues = ids.map(clueById);
  const scored = CODES.map((code) => {
    const points = clues.map((c) => (c.states.includes(code) ? 2 : c.sometimes?.includes(code) ? 1 : 0));
    return {
      code,
      hits: points.filter(Boolean).length,
      sum: points.reduce<number>((a, b) => a + b, 0),
    };
  });
  const hits = Math.max(...scored.map((s) => s.hits));
  return {
    states: scored
      .filter((s) => hits > 0 && s.hits === hits)
      .sort((a, b) => b.sum - a.sum)
      .map(({ code, sum }) => ({ code, typical: sum === clues.length * 2 })),
    complete: hits === clues.length,
    hits,
  };
}

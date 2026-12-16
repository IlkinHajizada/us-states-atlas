import type { Atlas, Clue, ClueId, PlaceCode } from '@/atlases/types';

export type Strength = 'unique' | 'strong' | 'typical' | 'sometimes';

export const clueById = (atlas: Atlas, id: ClueId): Clue =>
  atlas.clues.find((clue) => clue.id === id) as Clue;

/** A clue that fits more places than this says nothing about one of them, e.g. a front plate. */
const COMMON = 20;

/** How many places a clue leaves open; "sometimes" places count half. */
export const spread = (clue: Clue) => clue.places.length + clue.sometimes.length / 2;

function strengthOf(clue: Clue): Strength {
  const open = spread(clue);
  return open === 1 ? 'unique' : open <= 3.5 ? 'strong' : 'typical';
}

/** A place's clues, the most telling first. */
export function cluesOf(atlas: Atlas, code: PlaceCode): { clue: Clue; strength: Strength }[] {
  const own = atlas.clues
    .filter((c) => c.places.includes(code) && c.places.length <= COMMON)
    .sort((a, b) => spread(a) - spread(b))
    .map((clue) => ({ clue, strength: strengthOf(clue) }));
  const rare = atlas.clues
    .filter((c) => c.sometimes.includes(code))
    .map((clue) => ({
      clue,
      strength: 'sometimes' as const,
    }));
  return [...own, ...rare];
}

/** The clues worth showing on a place's card: typical ones, topped up with "sometimes" to four. */
export function topClues(atlas: Atlas, code: PlaceCode, max: number) {
  const all = cluesOf(atlas, code);
  const typical = all.filter((c) => c.strength !== 'sometimes');
  const rare = all.filter((c) => c.strength === 'sometimes');
  return [...typical, ...rare.slice(0, Math.max(0, 4 - typical.length))].slice(0, max);
}

/** Clues that work as a quiz question on their own. */
export const quizClues = (atlas: Atlas, code: PlaceCode) =>
  cluesOf(atlas, code)
    .filter(({ clue, strength }) => strength !== 'sometimes' && spread(clue) <= 4 && clue.group !== 'stores')
    .slice(0, 3)
    .map(({ clue }) => clue.id);

export interface Match {
  /** Places that fit every clue, or the closest ones when none does. */
  places: { code: PlaceCode; typical: boolean }[];
  complete: boolean;
  /** How many of the chosen clues the listed places fit. */
  hits: number;
}

/** Narrows the map down to the places that fit the clues seen on the street. */
export function matchPlaces(atlas: Atlas, ids: readonly ClueId[]): Match {
  if (!ids.length) return { places: [], complete: false, hits: 0 };
  const clues = ids.map((id) => clueById(atlas, id));
  const scored = atlas.codes.map((code) => {
    const points = clues.map((c) => (c.places.includes(code) ? 2 : c.sometimes.includes(code) ? 1 : 0));
    return {
      code,
      hits: points.filter(Boolean).length,
      sum: points.reduce<number>((a, b) => a + b, 0),
    };
  });
  const hits = Math.max(...scored.map((s) => s.hits));
  return {
    places: scored
      .filter((s) => hits > 0 && s.hits === hits)
      .sort((a, b) => b.sum - a.sum)
      .map(({ code, sum }) => ({ code, typical: sum === clues.length * 2 })),
    complete: hits === clues.length,
    hits,
  };
}

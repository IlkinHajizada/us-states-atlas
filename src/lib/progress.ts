import { useSyncExternalStore } from 'react';
import { ATLAS_IDS, PLACE_CODES, type AtlasId, type PlaceCode, type StopId } from '@/atlases/types';
import type { GameId } from '@/i18n/routes';

/** What the visitor has learned in one atlas. Stored only in this browser. */
export interface Progress {
  places: Partial<Record<PlaceCode, { place?: boolean; capital?: boolean }>>;
  stops: StopId[];
  /** Percent, points or a count, depending on the game. */
  best: Partial<Record<GameId, number>>;
}

export type Skill = 'place' | 'capital';

const KEYS: Record<AtlasId, string> = { us: 'us-states-atlas:v1', europe: 'us-states-atlas:europe:v1' };
const EMPTY: Progress = { places: {}, stops: [], best: {} };

/** Reads stored progress and drops anything that does not have the expected shape. */
export function parseProgress(atlas: AtlasId, raw: string | null): Progress {
  if (!raw) return EMPTY;
  try {
    // The places were called "states" while the US was the only atlas.
    const data = JSON.parse(raw) as (Partial<Progress> & { states?: Progress['places'] }) | null;
    if (!data || typeof data !== 'object') return EMPTY;
    const stored = data.places ?? data.states ?? {};
    const places: Progress['places'] = {};
    for (const code of PLACE_CODES[atlas]) {
      const skills = stored[code];
      if (skills) places[code] = { place: skills.place === true, capital: skills.capital === true };
    }
    const best = Object.fromEntries(
      Object.entries(data.best ?? {}).filter(([, value]) => Number.isFinite(value)),
    );
    return { places, stops: Array.isArray(data.stops) ? data.stops : [], best };
  } catch {
    return EMPTY;
  }
}

function createStore(atlas: AtlasId) {
  const key = KEYS[atlas];
  const listeners = new Set<() => void>();
  let current: Progress | undefined;

  const read = (): Progress => {
    if (current) return current;
    try {
      current = parseProgress(atlas, localStorage.getItem(key));
    } catch {
      current = EMPTY; // storage is blocked, play on without saving
    }
    return current;
  };
  const write = (next: Progress) => {
    current = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // storage is blocked or full
    }
    listeners.forEach((listener) => listener());
  };
  const subscribe = (listener: () => void) => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key && event.key !== null) return;
      current = undefined;
      listener();
    };
    listeners.add(listener);
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', onStorage);
    };
  };
  return { read, write, subscribe };
}

const stores = Object.fromEntries(ATLAS_IDS.map((id) => [id, createStore(id)])) as Record<
  AtlasId,
  ReturnType<typeof createStore>
>;

export const useProgress = (atlas: AtlasId) =>
  useSyncExternalStore(stores[atlas].subscribe, stores[atlas].read, () => EMPTY);
export const getProgress = (atlas: AtlasId) => stores[atlas].read();
export const onProgress = (atlas: AtlasId, listener: () => void) => stores[atlas].subscribe(listener);

export const hasSkill = (p: Progress, code: PlaceCode, skill: Skill) => p.places[code]?.[skill] === true;
/** A plate is earned when both the place and the capital are known. */
export const ownsPlate = (p: Progress, code: PlaceCode) =>
  hasSkill(p, code, 'place') && hasSkill(p, code, 'capital');
export const countPlates = (p: Progress) =>
  Object.values(p.places).filter((skills) => skills.place && skills.capital).length;

/** Saves an answer. Returns true when it earned a new plate. */
export function recordAnswer(atlas: AtlasId, code: PlaceCode, skill: Skill, correct: boolean): boolean {
  const before = getProgress(atlas);
  const next = {
    ...before,
    places: { ...before.places, [code]: { ...before.places[code], [skill]: correct } },
  };
  stores[atlas].write(next);
  return !ownsPlate(before, code) && ownsPlate(next, code);
}

export function completeStop(atlas: AtlasId, stop: StopId) {
  const p = getProgress(atlas);
  if (!p.stops.includes(stop)) stores[atlas].write({ ...p, stops: [...p.stops, stop] });
}

export function saveBest(atlas: AtlasId, game: GameId, score: number) {
  const p = getProgress(atlas);
  if (score > (p.best[game] ?? 0)) stores[atlas].write({ ...p, best: { ...p.best, [game]: score } });
}

export const resetProgress = (atlas: AtlasId) => stores[atlas].write(EMPTY);

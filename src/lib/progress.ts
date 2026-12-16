import { useSyncExternalStore } from 'react';
import type { StopId } from '@/data/regions';
import { CODES } from '@/data/states';
import { isStateCode, type StateCode } from '@/data/types';
import type { GameId } from '@/i18n/routes';

/** What the visitor has learned. Stored only in this browser. */
export interface Progress {
  states: Partial<Record<StateCode, { place?: boolean; capital?: boolean }>>;
  stops: StopId[];
  /** Percent, points or a count, depending on the game. */
  best: Partial<Record<GameId, number>>;
}

export type Skill = 'place' | 'capital';

const KEY = 'us-states-atlas:v1';
const EMPTY: Progress = { states: {}, stops: [], best: {} };

/** Reads stored progress and drops anything that does not have the expected shape. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return EMPTY;
  try {
    const data = JSON.parse(raw) as Partial<Progress> | null;
    if (!data || typeof data !== 'object') return EMPTY;
    const states: Progress['states'] = {};
    for (const [code, skills] of Object.entries(data.states ?? {})) {
      if (isStateCode(code) && skills) {
        states[code] = { place: skills.place === true, capital: skills.capital === true };
      }
    }
    const best = Object.fromEntries(
      Object.entries(data.best ?? {}).filter(([, value]) => Number.isFinite(value)),
    );
    return { states, stops: Array.isArray(data.stops) ? data.stops : [], best };
  } catch {
    return EMPTY;
  }
}

let current: Progress | undefined;
const listeners = new Set<() => void>();

const read = (): Progress => {
  if (current) return current;
  try {
    current = parseProgress(localStorage.getItem(KEY));
  } catch {
    current = EMPTY; // storage is blocked, play on without saving
  }
  return current;
};

function write(next: Progress) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage is blocked or full
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    current = undefined;
    listener();
  };
  listeners.add(listener);
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export const useProgress = () => useSyncExternalStore(subscribe, read, () => EMPTY);
export const getProgress = read;
export const onProgress = subscribe;

export const hasSkill = (p: Progress, code: StateCode, skill: Skill) => p.states[code]?.[skill] === true;
/** A plate is earned when both the place and the capital are known. */
export const ownsPlate = (p: Progress, code: StateCode) =>
  hasSkill(p, code, 'place') && hasSkill(p, code, 'capital');
export const ownedPlates = (p: Progress) => CODES.filter((code) => ownsPlate(p, code));

/** Saves an answer. Returns true when it earned a new plate. */
export function recordAnswer(code: StateCode, skill: Skill, correct: boolean): boolean {
  const before = read();
  const next = {
    ...before,
    states: { ...before.states, [code]: { ...before.states[code], [skill]: correct } },
  };
  write(next);
  return !ownsPlate(before, code) && ownsPlate(next, code);
}

export function completeStop(stop: StopId) {
  const p = read();
  if (!p.stops.includes(stop)) write({ ...p, stops: [...p.stops, stop] });
}

export function saveBest(game: GameId, score: number) {
  const p = read();
  if (score > (p.best[game] ?? 0)) write({ ...p, best: { ...p.best, [game]: score } });
}

export const resetProgress = () => write(EMPTY);

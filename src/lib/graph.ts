import type { StateCode } from '@/data/types';
import { GEO } from './geo';

/** Neighbouring states, without the District of Columbia. */
export const neighborsOf = (code: StateCode): StateCode[] =>
  GEO[code].neighbors.filter((n): n is StateCode => n !== 'DC');

/** The fewest-borders way between two states, both ends included, or null (Alaska, Hawaii). */
export function shortestPath(from: StateCode, to: StateCode): StateCode[] | null {
  const cameFrom = new Map<StateCode, StateCode | null>([[from, null]]);
  const queue: StateCode[] = [from];
  for (let code = queue.shift(); code && code !== to; code = queue.shift()) {
    for (const next of neighborsOf(code)) {
      if (cameFrom.has(next)) continue;
      cameFrom.set(next, code);
      queue.push(next);
    }
  }
  if (!cameFrom.has(to)) return null;
  const path: StateCode[] = [];
  for (let code: StateCode | null = to; code; code = cameFrom.get(code) ?? null) path.unshift(code);
  return path;
}

/** Number of borders between two states; Infinity when there is no way by land. */
export const borderDistance = (from: StateCode, to: StateCode): number =>
  (shortestPath(from, to)?.length ?? Infinity) - 1;

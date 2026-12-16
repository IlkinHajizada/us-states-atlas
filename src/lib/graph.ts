import type { Atlas, PlaceCode } from '@/atlases/types';

/** Neighbouring places, without the District of Columbia. */
export const neighborsOf = (atlas: Atlas, code: PlaceCode): PlaceCode[] =>
  atlas.map.shapes[code].neighbors.filter((n): n is PlaceCode => n in atlas.places);

/** The fewest-borders way between two places, both ends included, or null (Hawaii, Iceland). */
export function shortestPath(atlas: Atlas, from: PlaceCode, to: PlaceCode): PlaceCode[] | null {
  const cameFrom = new Map<PlaceCode, PlaceCode | null>([[from, null]]);
  const queue: PlaceCode[] = [from];
  for (let code = queue.shift(); code && code !== to; code = queue.shift()) {
    for (const next of neighborsOf(atlas, code)) {
      if (cameFrom.has(next)) continue;
      cameFrom.set(next, code);
      queue.push(next);
    }
  }
  if (!cameFrom.has(to)) return null;
  const path: PlaceCode[] = [];
  for (let code: PlaceCode | null = to; code; code = cameFrom.get(code) ?? null) path.unshift(code);
  return path;
}

/** Number of borders between two places; Infinity when there is no way by land. */
export const borderDistance = (atlas: Atlas, from: PlaceCode, to: PlaceCode): number =>
  (shortestPath(atlas, from, to)?.length ?? Infinity) - 1;

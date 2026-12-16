import geo from '@/data/geo.json';
import sightPoints from '@/data/sight-points.json';
import type { SightId } from '@/data/sights';
import type { MapCode } from '@/data/types';

/**
 * Map geometry in a 975×610 Albers USA projection (us-atlas).
 * Outlines live in shapes.json and are served once as /us-map.svg, so scripts stay small.
 */
export type Point = readonly [number, number];
export type ViewBox = readonly [x: number, y: number, width: number, height: number];

export interface Geometry {
  /** left, top, right, bottom */
  box: readonly [number, number, number, number];
  center: Point;
  capital: Point;
  neighbors: MapCode[];
}

export const GEO = geo as unknown as Record<MapCode, Geometry>;
export const SIGHT_POINTS = sightPoints as unknown as Record<SightId, Point>;
export const MAP_CODES = Object.keys(GEO) as MapCode[];

/** The whole country with room for the small-state callouts. */
export const HOME: ViewBox = [-60, -4, 1042, 618];
export const MIN_WIDTH = 110;
export const MAP_SPRITE = '/us-map.svg';
export const shapeRef = (code: MapCode) => `${MAP_SPRITE}#${code}`;

/** Label positions where the geometric centre falls in water or on a border. */
const LABEL_AT: Partial<Record<MapCode, Point>> = {
  FL: [792, 520], LA: [562, 476], MI: [688, 192], CA: [76, 285], ID: [198, 168],
  NV: [143, 240], OK: [482, 378], KY: [696, 320], WV: [760, 292], VA: [806, 302],
  AK: [112, 512], HI: [312, 585], MN: [520, 130], NY: [836, 168], TN: [674, 361],
  NH: [893, 144], MD: [826, 257], MA: [889, 173], NJ: [864, 232], DE: [855, 264],
}; // prettier-ignore

/** States too small for a label on the spot get one in the ocean, joined by a line. */
export const CALLOUTS: Partial<Record<MapCode, Point>> = {
  VT: [842, 84], NH: [874, 56], MA: [954, 192], RI: [954, 221], CT: [954, 250],
  NJ: [954, 279], DE: [954, 308], MD: [954, 337], DC: [954, 366], HI: [250, 590],
}; // prettier-ignore

export const labelPoint = (code: MapCode): Point => LABEL_AT[code] ?? GEO[code].center;

export const sizeOf = (code: MapCode): Point => {
  const [left, top, right, bottom] = GEO[code].box;
  return [right - left, bottom - top];
};

/** A view that shows all the given states, in the proportions of the whole map. */
export function fitStates(codes: readonly MapCode[], padding = 28, minWidth = 150): ViewBox {
  const boxes = codes.map((code) => GEO[code].box);
  const left = Math.min(...boxes.map((b) => b[0]));
  const top = Math.min(...boxes.map((b) => b[1]));
  const right = Math.max(...boxes.map((b) => b[2]));
  const bottom = Math.max(...boxes.map((b) => b[3]));
  const ratio = HOME[2] / HOME[3];
  const width = Math.max(minWidth, right - left + 2 * padding, (bottom - top + 2 * padding) * ratio);
  if (width >= HOME[2]) return HOME;
  const height = width / ratio;
  return [(left + right - width) / 2, (top + bottom - height) / 2, width, height];
}

/** Keeps a view inside the map. */
export const clampView = ([x, y, w, h]: ViewBox): ViewBox => [
  Math.max(HOME[0], Math.min(x, HOME[0] + HOME[2] - w)),
  Math.max(HOME[1], Math.min(y, HOME[1] + HOME[3] - h)),
  w,
  h,
];

/** Zooms by a factor around a point; below 1 zooms in. */
export function zoomView([x, y, w, h]: ViewBox, factor: number, at: Point = [x + w / 2, y + h / 2]): ViewBox {
  const width = Math.min(HOME[2], Math.max(MIN_WIDTH, w * factor));
  const k = width / w;
  return clampView([at[0] - (at[0] - x) * k, at[1] - (at[1] - y) * k, width, h * k]);
}

export function starPoints(x: number, y: number, radius: number): string {
  return Array.from({ length: 10 }, (_, i) => {
    const angle = Math.PI * (i / 5 - 0.5);
    const r = i % 2 ? radius * 0.4 : radius;
    return `${(x + r * Math.cos(angle)).toFixed(1)},${(y + r * Math.sin(angle)).toFixed(1)}`;
  }).join(' ');
}

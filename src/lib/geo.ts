import type { AtlasMap, MapCode, Point, ViewBox } from '@/atlases/types';

export type { ViewBox };

/** The narrowest view, in map units. */
export const MIN_WIDTH = 110;
export const shapeRef = (map: AtlasMap, code: MapCode) => `${map.sprite}#${code}`;
export const labelPoint = (map: AtlasMap, code: MapCode): Point =>
  map.labelAt[code] ?? map.shapes[code].center;

export const sizeOf = (map: AtlasMap, code: MapCode): Point => {
  const [left, top, right, bottom] = map.shapes[code].box;
  return [right - left, bottom - top];
};

/** A view that shows all the given places, in the proportions of the whole map. */
export function fitPlaces(map: AtlasMap, codes: readonly MapCode[], padding = 28, minWidth = 150): ViewBox {
  const { home, insets, shapes } = map;
  if (codes.some((code) => (insets as readonly MapCode[]).includes(code))) return home;
  const boxes = codes.map((code) => shapes[code].box);
  const left = Math.min(...boxes.map((b) => b[0]));
  const top = Math.min(...boxes.map((b) => b[1]));
  const right = Math.max(...boxes.map((b) => b[2]));
  const bottom = Math.max(...boxes.map((b) => b[3]));
  const ratio = home[2] / home[3];
  const width = Math.max(minWidth, right - left + 2 * padding, (bottom - top + 2 * padding) * ratio);
  if (width >= home[2]) return home;
  const height = width / ratio;
  return [(left + right - width) / 2, (top + bottom - height) / 2, width, height];
}

/** Keeps a view inside the map. */
export const clampView = (home: ViewBox, [x, y, w, h]: ViewBox): ViewBox => [
  Math.max(home[0], Math.min(x, home[0] + home[2] - w)),
  Math.max(home[1], Math.min(y, home[1] + home[3] - h)),
  w,
  h,
];

/** Zooms by a factor around a point; below 1 zooms in. */
export function zoomView(
  home: ViewBox,
  [x, y, w, h]: ViewBox,
  factor: number,
  at: Point = [x + w / 2, y + h / 2],
): ViewBox {
  const width = Math.min(home[2], Math.max(MIN_WIDTH, w * factor));
  const k = width / w;
  return clampView(home, [at[0] - (at[0] - x) * k, at[1] - (at[1] - y) * k, width, h * k]);
}

export function starPoints(x: number, y: number, radius: number): string {
  return Array.from({ length: 10 }, (_, i) => {
    const angle = Math.PI * (i / 5 - 0.5);
    const r = i % 2 ? radius * 0.4 : radius;
    return `${(x + r * Math.cos(angle)).toFixed(1)},${(y + r * Math.sin(angle)).toFixed(1)}`;
  }).join(' ');
}

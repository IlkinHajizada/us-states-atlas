import type { Atlas, MapCode, PlaceCode, RegionId, TimeZoneId } from '@/atlases/types';

/** Map colours as CSS variables; values are in src/styles/tokens.css. */
export const regionColor = (region: RegionId) => `var(--region-${region})`;
export const zoneColor = (zone: TimeZoneId) => `var(--zone-${zone})`;
/** The region, time zone and population of anything on the map. */
export const onMap = (atlas: Atlas, code: MapCode) =>
  atlas.district?.code === code ? atlas.district : atlas.places[code as PlaceCode];
export const placeColor = (atlas: Atlas, code: MapCode) => regionColor(onMap(atlas, code).region);

export const LAND = 'var(--land)';
export const LAND_DIM = 'color-mix(in srgb, var(--land) 42%, var(--sign))';
export const ACCENT = 'var(--yellow)';
export const ACCENT_PALE = '#ffeab3';
export const WRONG = 'var(--wrong)';

import { STATES } from '@/data/states';
import type { MapCode, RegionId, TimeZoneId } from '@/data/types';

/** Map colours as CSS variables; values are in src/styles/tokens.css. */
export const regionColor = (region: RegionId) => `var(--region-${region})`;
export const zoneColor = (zone: TimeZoneId) => `var(--zone-${zone})`;
export const stateColor = (code: MapCode) => regionColor(code === 'DC' ? 'south' : STATES[code].region);

export const LAND = 'var(--land)';
export const LAND_DIM = 'color-mix(in srgb, var(--land) 42%, var(--sign))';
export const ACCENT = 'var(--yellow)';
export const ACCENT_PALE = '#ffeab3';
export const WRONG = 'var(--wrong)';

import type { MapCode } from './types';

/** Landmarks. Their positions on the map come from scripts/build-geo.mjs. */
export const SIGHTS = [
  { id: 'statue-of-liberty', state: 'NY', lonLat: [-74.04, 40.69] },
  { id: 'white-house', state: 'DC', lonLat: [-77.04, 38.9] },
  { id: 'niagara-falls', state: 'NY', lonLat: [-79.07, 43.08] },
  { id: 'kennedy-space-center', state: 'FL', lonLat: [-80.65, 28.57] },
  { id: 'everglades', state: 'FL', lonLat: [-80.9, 25.6] },
  { id: 'millennium-park', state: 'IL', lonLat: [-87.62, 41.88] },
  { id: 'gateway-arch', state: 'MO', lonLat: [-90.18, 38.62] },
  { id: 'french-quarter', state: 'LA', lonLat: [-90.06, 29.96] },
  { id: 'alamo', state: 'TX', lonLat: [-98.49, 29.43] },
  { id: 'mount-rushmore', state: 'SD', lonLat: [-103.46, 43.88] },
  { id: 'yellowstone', state: 'WY', lonLat: [-110.6, 44.6] },
  { id: 'grand-canyon', state: 'AZ', lonLat: [-112.11, 36.1] },
  { id: 'las-vegas', state: 'NV', lonLat: [-115.17, 36.11] },
  { id: 'hollywood', state: 'CA', lonLat: [-118.32, 34.13] },
  { id: 'golden-gate', state: 'CA', lonLat: [-122.48, 37.82] },
  { id: 'space-needle', state: 'WA', lonLat: [-122.35, 47.62] },
  { id: 'denali', state: 'AK', lonLat: [-151, 63.07] },
  { id: 'pearl-harbor', state: 'HI', lonLat: [-157.95, 21.36] },
] as const satisfies readonly {
  id: string;
  state: MapCode;
  lonLat: readonly [number, number];
}[];

export type SightId = (typeof SIGHTS)[number]['id'];

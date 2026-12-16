import { geoAlbersUsa, geoAzimuthalEqualArea } from 'd3-geo';
import type { AtlasId } from './types.ts';

/** Longitude and latitude to map units. Used while building only. */
export const PROJECTIONS: Record<AtlasId, (point: [number, number]) => [number, number] | null> = {
  // The projection us-atlas used for its outlines.
  us: geoAlbersUsa().scale(1300).translate([487.5, 305]),
  // Equal areas, as on the maps of the EU's statistical office, turned a little to the east.
  europe: geoAzimuthalEqualArea().rotate([-17, -52]).scale(1235).translate([480, 400]),
};

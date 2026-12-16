import type { MapCode, PlaceCode, ViewBox } from '@/atlases/types';

/** What an atlas chooses for the cover pictures of its games: src/atlases/<atlas>/GameCovers. */
export interface CoverArt {
  /** The first place is highlighted, the others surround it. */
  find: readonly MapCode[];
  name: readonly MapCode[];
  capital: { places: readonly MapCode[]; stars: readonly [PlaceCode, ...PlaceCode[]] };
  shape: MapCode;
  route: { view: ViewBox; trip: readonly MapCode[]; around: readonly MapCode[] };
  sprint: ViewBox;
  mixed: { places: readonly MapCode[]; star: PlaceCode };
}

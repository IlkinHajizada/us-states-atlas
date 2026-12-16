import type { ImageMetadata } from 'astro';
import europe from 'virtual:atlas/europe/photos';
import us from 'virtual:atlas/us/photos';
import type { AtlasId, PlaceCode } from '@/atlases/types';
import type { Locale } from '@/config/locales';

/** Who took a roadside photo. */
export interface PhotoCredit {
  /** Name of the file in src/assets/photos, without .jpg. */
  file: string;
  author: string;
  license: string;
  page: string;
  caption: Record<Locale, string>;
}

export interface Photo extends PhotoCredit {
  image: ImageMetadata;
}

const CREDITS = { us, europe };
const FILES = import.meta.glob<ImageMetadata>('../assets/photos/*.jpg', { eager: true, import: 'default' });

export const photoCodes = (atlas: AtlasId) => Object.keys(CREDITS[atlas]) as PlaceCode[];

export function photoOf(atlas: AtlasId, code: PlaceCode): Photo | undefined {
  const credit = CREDITS[atlas][code];
  const image = credit && FILES[`../assets/photos/${credit.file}.jpg`];
  return image ? { ...credit, image } : undefined;
}

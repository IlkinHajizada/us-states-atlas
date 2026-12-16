import type { ImageMetadata } from 'astro';
import credits from 'virtual:atlas/photos';
import type { Locale } from '@/config/locales';
import type { StateCode } from './types';

/** Who took a roadside photo. The files are src/assets/photos/<code>.jpg. */
export interface PhotoCredit {
  author: string;
  license: string;
  page: string;
  caption: Record<Locale, string>;
}

export interface Photo extends PhotoCredit {
  image: ImageMetadata;
}

const FILES = import.meta.glob<ImageMetadata>('../assets/photos/*.jpg', { eager: true, import: 'default' });

export const PHOTO_CODES = Object.keys(credits) as StateCode[];

export function photoOf(code: StateCode): Photo | undefined {
  const credit = credits[code];
  const image = FILES[`../assets/photos/${code}.jpg`];
  return credit && image ? { ...credit, image } : undefined;
}

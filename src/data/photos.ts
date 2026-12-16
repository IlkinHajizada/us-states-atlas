import type { ImageMetadata } from 'astro';
import type { Locale } from '@/config/locales';
import credits from './photos.json';
import type { StateCode } from './types';

/** Roadside photos from Wikimedia Commons. Files: src/assets/photos/<code>.jpg, details: photos.json. */
interface Credit {
  author: string;
  license: string;
  /** The file's page on Wikimedia Commons. */
  page: string;
  caption: Record<Locale, string>;
}

const FILES = import.meta.glob<ImageMetadata>('../assets/photos/*.jpg', { eager: true, import: 'default' });
const CREDITS = credits as Partial<Record<StateCode, Credit>>;

export const PHOTO_CODES = Object.keys(CREDITS) as StateCode[];

export interface Photo extends Credit {
  image: ImageMetadata;
}

export function photoOf(code: StateCode): Photo | undefined {
  const credit = CREDITS[code];
  const image = FILES[`../assets/photos/${code}.jpg`];
  return credit && image ? { ...credit, image } : undefined;
}

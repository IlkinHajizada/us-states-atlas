import type { COUNTRY_CODES } from '../types';

type CountryCode = (typeof COUNTRY_CODES)[number];

/**
 * A street name sign for each country: a real street, written the way signs write it there, so the
 * word for "street" is on it. Colours are those of a well-known city; other towns may differ.
 */
interface StreetSign {
  lines: readonly [string, string?];
  background: string;
  ink: string;
  border?: string;
}

const BLUE = { background: '#1c4f9c', ink: '#fff', border: '#fff' };
const WHITE = { background: '#fff', ink: '#1a1d1f', border: '#1a1d1f' };
const GREEN = { background: '#1c6b45', ink: '#fff', border: '#fff' };
const RED = { background: '#a81e2c', ink: '#fff', border: '#fff' };

// prettier-ignore
export const STREET_SIGNS: Record<CountryCode, StreetSign> = {
  AL: { ...BLUE, lines: ['Rruga e Durrësit'] },
  AD: { ...WHITE, lines: ['Avinguda', 'Meritxell'] },
  AM: { ...BLUE, lines: ['Աբովյան փողոց', 'Abovyan Street'] },
  AT: { ...BLUE, lines: ['Mariahilfer', 'Straße'] },
  AZ: { ...BLUE, lines: ['Nizami küçəsi'] },
  BY: { ...BLUE, lines: ['вул. Леніна'] },
  BE: { ...BLUE, lines: ['Rue Neuve', 'Nieuwstraat'] },
  BA: { ...BLUE, lines: ['Ulica', 'Maršala Tita'] },
  BG: { ...BLUE, lines: ['ул. Граф', 'Игнатиев'] },
  HR: { ...BLUE, lines: ['Ulica Ivana', 'Tkalčića'] },
  CY: { ...BLUE, lines: ['Οδός Λήδρας', 'Ledra Street'] },
  CZ: { ...RED, lines: ['Vodičkova', 'ulice'] },
  DK: { ...WHITE, lines: ['Vesterbrogade'] },
  EE: { ...BLUE, lines: ['Pikk tänav'] },
  FI: { ...WHITE, lines: ['Aleksanterinkatu', 'Alexandersgatan'] },
  FR: { ...BLUE, border: '#1c6b45', lines: ['Rue de', 'Rivoli'] },
  GE: { ...BLUE, lines: ['აბაშიძის ქუჩა', 'Abashidze Street'] },
  DE: { ...WHITE, lines: ['Friedrichstraße'] },
  GR: { ...BLUE, lines: ['Οδός Ερμού', 'Ermou Street'] },
  HU: { ...WHITE, lines: ['Váci utca'] },
  IS: { ...BLUE, lines: ['Laugavegur'] },
  IE: { ...GREEN, lines: ['Sráid Grafton', 'Grafton Street'] },
  IT: { background: '#efece4', ink: '#2a2a28', border: '#2a2a28', lines: ['Via del', 'Corso'] },
  XK: { ...BLUE, lines: ['Rruga Garibaldi', 'Ulica Garibaldi'] },
  LV: { ...BLUE, lines: ['Brīvības iela'] },
  LI: { ...WHITE, lines: ['Landstrasse'] },
  LT: { ...BLUE, lines: ['Pilies gatvė'] },
  LU: { ...BLUE, lines: ['Rue Philippe II', 'Philippsgaass'] },
  MT: { ...WHITE, lines: ['Triq', 'ir-Repubblika'] },
  MD: { ...BLUE, lines: ['Strada', 'Pușkin'] },
  MC: { ...WHITE, border: '#b01c2e', lines: ['Rue Grimaldi', 'Carrera Grimaldi'] },
  ME: { ...BLUE, lines: ['Ulica slobode', 'Улица слободе'] },
  NL: { ...BLUE, lines: ['Kalverstraat'] },
  MK: { ...BLUE, lines: ['ул. Македонија'] },
  NO: { ...WHITE, lines: ['Storgata'] },
  PL: { ...BLUE, lines: ['ul. Floriańska'] },
  PT: { ...WHITE, border: '#1c4f9c', ink: '#1c4f9c', lines: ['Rua', 'Augusta'] },
  RO: { ...BLUE, lines: ['Strada', 'Lipscani'] },
  RU: { ...BLUE, lines: ['ул. Арбат'] },
  SM: { ...WHITE, lines: ['Contrada', 'del Collegio'] },
  RS: { ...BLUE, lines: ['Улица Кнез', 'Михаилова'] },
  SK: { ...WHITE, lines: ['Obchodná', 'ulica'] },
  SI: { ...WHITE, lines: ['Čopova ulica'] },
  ES: { ...BLUE, lines: ['Calle de', 'Alcalá'] },
  SE: { ...BLUE, lines: ['Drottninggatan'] },
  CH: { ...BLUE, lines: ['Bahnhofstrasse'] },
  TR: { ...BLUE, lines: ['İstiklal', 'Caddesi'] },
  UA: { ...BLUE, lines: ['вулиця', 'Хрещатик'] },
  GB: { ...WHITE, border: '#fff', lines: ['Baker Street', 'City of Westminster'] },
  VA: { background: '#efece4', ink: '#2a2a28', border: '#2a2a28', lines: ['Via del', 'Belvedere'] },
};

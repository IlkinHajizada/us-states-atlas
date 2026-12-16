import type { Format } from '../types';

export const digits = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
export const decimal = (n: number, places = 1) => String(+n.toFixed(places)).replace('.', ',');
export const ordinal = (n: number) => `${n}.`;
export const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
export const TURKEY_KM2 = 783_562;
/** How many times larger: 2.4, or 1,239 when a fraction means nothing. */
export const times = (n: number) => (n < 100 ? decimal(n) : digits(Math.round(n)));

export const format: Format = {
  digits,
  decimal,
  ordinal,
  date: (day, month) => `${day} ${MONTHS[month]}`,
  area: (km2) => `${km2 < 100 ? decimal(km2, 2) : digits(km2)} km²`,
};

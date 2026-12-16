import type { Format } from '../types';

export const digits = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
export const decimal = (n: number, places = 1) => String(+n.toFixed(places));
export const ordinal = (n: number) => {
  const last = n % 100 > 10 && n % 100 < 14 ? 0 : n % 10;
  return `${n}${['th', 'st', 'nd', 'rd'][last] ?? 'th'}`;
};
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const UK_KM2 = 243_610;
export const SQ_MI = 0.386102;
export const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const size = (n: number) => (n < 100 ? decimal(n, 2) : digits(Math.round(n)));
/** How many times larger: 2.4, or 1,239 when a fraction means nothing. */
export const times = (n: number) => (n < 100 ? decimal(n) : digits(Math.round(n)));

export const format: Format = {
  digits,
  decimal,
  ordinal,
  date: (day, month) => `${MONTHS[month]} ${day}`,
  area: (km2) => `${size(km2)} km² (${size(km2 * SQ_MI)} sq mi)`,
};

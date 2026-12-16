import type { Format } from '../types';

export const digits = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
export const decimal = (n: number, places = 1) => String(+n.toFixed(places)).replace('.', ',');
export const ordinal = (n: number) => `${n}-й`;
export const MONTHS = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
export const GERMANY_KM2 = 357_592;
/** 1 штат, 2 штата, 5 штатов. */
export const form = (n: number, one: string, few: string, many: string) => {
  const last = n % 10;
  if (n % 100 > 10 && n % 100 < 20) return many;
  return last === 1 ? one : last > 1 && last < 5 ? few : many;
};
export const states = (n: number) => `${n} ${form(n, 'штат', 'штата', 'штатов')}`;
export const times = (n: number) => {
  if (n >= 100) return `${digits(Math.round(n))} ${form(Math.round(n), 'раз', 'раза', 'раз')}`;
  const rounded = +n.toFixed(1);
  return `${decimal(n)} ${Number.isInteger(rounded) ? form(rounded, 'раз', 'раза', 'раз') : 'раза'}`;
};

export const format: Format = {
  digits,
  decimal,
  ordinal,
  date: (day, month) => `${day} ${MONTHS[month]}`,
  area: (km2) => `${km2 < 100 ? decimal(km2, 2) : digits(km2)} км²`,
};

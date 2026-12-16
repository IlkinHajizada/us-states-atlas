export const digits = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
export const decimal = (n: number, places = 1) => String(+n.toFixed(places)).replace('.', ',');
export const ENDINGS = ['', 'ci', 'ci', 'cü', 'cü', 'ci', 'cı', 'ci', 'ci', 'cu'];
export const TENS = ['', 'cu', 'ci', 'cu', 'cı', 'ci'];
export const ordinal = (n: number) => `${n}-${n % 10 ? ENDINGS[n % 10] : TENS[n / 10]}`;
export const MONTHS = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avq', 'sen', 'okt', 'noy', 'dek'];
export const AZERBAIJAN_KM2 = 86_600;
/** How many times larger: 2.4, or 1,239 when a fraction means nothing. */
export const times = (n: number) => (n < 100 ? decimal(n) : digits(Math.round(n)));

export const format = {
  digits,
  decimal,
  ordinal,
  /** `month` counts from 0. */
  date: (day: number, month: number) => `${day} ${MONTHS[month]}`,
  area: (km2: number) => `${km2 < 100 ? decimal(km2, 2) : digits(km2)} km²`,
};

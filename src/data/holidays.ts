/** Federal holidays. A rule is a fixed date or "nth weekday of the month" (-1 = last, weekday 0 = Sunday). */
export type HolidayRule = { month: number; day: number } | { month: number; weekday: number; nth: number };

export const HOLIDAYS = [
  { id: 'new-year', name: 'New Year’s Day', rule: { month: 1, day: 1 } },
  { id: 'mlk', name: 'Martin Luther King Jr. Day', rule: { month: 1, weekday: 1, nth: 3 } },
  { id: 'presidents', name: 'Presidents’ Day', rule: { month: 2, weekday: 1, nth: 3 } },
  { id: 'memorial', name: 'Memorial Day', rule: { month: 5, weekday: 1, nth: -1 } },
  { id: 'juneteenth', name: 'Juneteenth', rule: { month: 6, day: 19 } },
  { id: 'independence', name: 'Independence Day', rule: { month: 7, day: 4 } },
  { id: 'labor', name: 'Labor Day', rule: { month: 9, weekday: 1, nth: 1 } },
  { id: 'columbus', name: 'Columbus Day', rule: { month: 10, weekday: 1, nth: 2 } },
  { id: 'veterans', name: 'Veterans Day', rule: { month: 11, day: 11 } },
  { id: 'thanksgiving', name: 'Thanksgiving', rule: { month: 11, weekday: 4, nth: 4 } },
  { id: 'christmas', name: 'Christmas Day', rule: { month: 12, day: 25 } },
] as const satisfies readonly { id: string; name: string; rule: HolidayRule }[];

export type HolidayId = (typeof HOLIDAYS)[number]['id'];

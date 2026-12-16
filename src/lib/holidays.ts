import type { Holiday, HolidayRule } from '@/atlases/types';

export function holidayDate(year: number, rule: HolidayRule): Date {
  if ('day' in rule) return new Date(year, rule.month - 1, rule.day);
  if (rule.nth < 0) {
    const last = new Date(year, rule.month, 0);
    last.setDate(last.getDate() - ((last.getDay() - rule.weekday + 7) % 7));
    return last;
  }
  const first = new Date(year, rule.month - 1, 1);
  first.setDate(1 + ((rule.weekday - first.getDay() + 7) % 7) + (rule.nth - 1) * 7);
  return first;
}

/** The next date of every holiday, soonest first. */
export function upcomingHolidays(holidays: readonly Holiday[], now: Date) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const list = holidays
    .map((holiday) => {
      let date = holidayDate(today.getFullYear(), holiday.rule);
      if (date < today) date = holidayDate(today.getFullYear() + 1, holiday.rule);
      return { ...holiday, date };
    })
    .sort((a, b) => a.date.getTime() - b.date.getTime());
  const daysLeft = Math.round(((list[0]?.date.getTime() ?? 0) - today.getTime()) / 86_400_000);
  return { list, daysLeft };
}

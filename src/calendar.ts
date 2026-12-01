/** Place matched titles on one day. Other days are left as they were. */

export type Calendar = Record<string, string[]>;

export function placeOnDay(calendar: Calendar, day: string, titles: string[]): Calendar {
  return { ...calendar, [day]: [...titles] };
}

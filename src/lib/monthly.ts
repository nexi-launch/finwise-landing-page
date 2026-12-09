import prayerTimesData from '@/data/prayer-times.json';

type Slot = { start: string; iqamah?: string };
type DayData = Record<string, Slot>;

export const PRAYERS = [
  { key: 'fajr', name: 'Fajr' },
  { key: 'sunrise', name: 'Sunrise' },
  { key: 'dhuhr', name: 'Dhuhr' },
  { key: 'asr', name: 'Asr' },
  { key: 'maghrib', name: 'Maghrib' },
  { key: 'isha', name: 'Isha' },
] as const;

export type PrayerKey = (typeof PRAYERS)[number]['key'];

/**
 * "6:55:00 PM" -> "6:55". The AM/PM in the sheet isn't reliable (Fajr is marked PM),
 * and the printed timetable has no AM/PM, so only hours and minutes are kept.
 */
export function shortTime(value?: string): string {
  if (!value) return '';
  const [h, m] = value.trim().split(' ')[0].split(':');
  const hour = Number(h);
  if (Number.isNaN(hour) || m === undefined) return '';
  return `${hour}:${m.padStart(2, '0')}`;
}

export type PrayerInfo = {
  key: PrayerKey;
  name: string;
  hasIqamah: boolean;
};

export type MonthDay = {
  key: string;
  day: number;
  weekday: string;
  isFriday: boolean;
  times: Record<PrayerKey, { adhan: string; iqamah: string }>;
};

export type Month = {
  monthKey: string;
  title: string;
  prayers: PrayerInfo[];
  days: MonthDay[];
};

const data = prayerTimesData as Record<string, DayData>;

export function getMonths(): Month[] {
  const monthMap = new Map<string, { key: string; day: number; data: DayData }[]>();
  for (const key of Object.keys(data).sort()) {
    const monthKey = key.slice(0, 7);
    if (!monthMap.has(monthKey)) monthMap.set(monthKey, []);
    monthMap.get(monthKey)!.push({ key, day: Number(key.slice(8, 10)), data: data[key] });
  }

  return [...monthMap.entries()].map(([monthKey, raw]) => {
    const [y, m] = monthKey.split('-').map(Number);
    const title = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', year: 'numeric' });

    const prayers: PrayerInfo[] = PRAYERS.map((p) => ({
      key: p.key,
      name: p.name,
      hasIqamah: raw.some((d) => Boolean(shortTime(d.data[p.key]?.iqamah))),
    }));

    const days: MonthDay[] = raw.map((d) => {
      const date = new Date(Date.UTC(y, m - 1, d.day));
      const times = {} as MonthDay['times'];
      for (const p of PRAYERS) {
        times[p.key] = { adhan: shortTime(d.data[p.key]?.start), iqamah: shortTime(d.data[p.key]?.iqamah) };
      }
      return {
        key: d.key,
        day: d.day,
        weekday: date.toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'short' }),
        isFriday: date.getUTCDay() === 5,
        times,
      };
    });

    return { monthKey, title, prayers, days };
  });
}

/** CSS variables for a table's grid: column widths in fr, and their total (used to size the text). */
export function gridStyle(widths: number[]): string {
  const total = widths.reduce((a, b) => a + b, 0);
  return `--cols: ${widths.map((w) => `${w}fr`).join(' ')}; --fr-total: ${total};`;
}

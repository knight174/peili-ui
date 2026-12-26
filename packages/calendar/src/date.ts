/** 与时区无关的公历日期（年 / 月 / 日） */
export interface CalendarDateParts {
  year: number;
  month: number;
  day: number;
}

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(year: number, month: number): number {
  if (month === 2) {
    return isLeapYear(year) ? 29 : 28;
  }
  return DAYS_IN_MONTH[month - 1] ?? 0;
}

export function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatIsoDate(date: CalendarDateParts): string {
  return `${date.year}-${pad2(date.month)}-${pad2(date.day)}`;
}

export function isValidDateParts(date: CalendarDateParts): boolean {
  if (
    !Number.isInteger(date.year)
    || !Number.isInteger(date.month)
    || !Number.isInteger(date.day)
  ) {
    return false;
  }
  if (date.month < 1 || date.month > 12) {
    return false;
  }
  const maxDay = getDaysInMonth(date.year, date.month);
  return date.day >= 1 && date.day <= maxDay;
}

/** 按本地年月日读取 `Date`，避免把日历日当成 UTC 瞬时时刻 */
export function dateFromLocal(value: Date): CalendarDateParts | null {
  if (Number.isNaN(value.getTime())) {
    return null;
  }
  return {
    year: value.getFullYear(),
    month: value.getMonth() + 1,
    day: value.getDate(),
  };
}

export function parseIsoDate(value: string): CalendarDateParts | null {
  const matched = ISO_DATE_RE.exec(value.trim());
  if (!matched) {
    return null;
  }
  const date = {
    year: Number(matched[1]),
    month: Number(matched[2]),
    day: Number(matched[3]),
  };
  return isValidDateParts(date) ? date : null;
}

export function parseCalendarValue(
  value: string | Date | null | undefined,
): CalendarDateParts | null {
  if (value == null || value === '') {
    return null;
  }
  if (value instanceof Date) {
    return dateFromLocal(value);
  }
  return parseIsoDate(value);
}

export function compareDateParts(a: CalendarDateParts, b: CalendarDateParts): number {
  if (a.year !== b.year) {
    return a.year - b.year;
  }
  if (a.month !== b.month) {
    return a.month - b.month;
  }
  return a.day - b.day;
}

export function isSameDate(
  a: CalendarDateParts | null,
  b: CalendarDateParts | null,
): boolean {
  if (!a || !b) {
    return a === b;
  }
  return a.year === b.year && a.month === b.month && a.day === b.day;
}

export function addDays(date: CalendarDateParts, amount: number): CalendarDateParts {
  const utc = Date.UTC(date.year, date.month - 1, date.day + amount);
  const next = new Date(utc);
  return {
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  };
}

/** 月份加减；目标月没有对应日时钳制到月末 */
export function addMonths(date: CalendarDateParts, amount: number): CalendarDateParts {
  const total = date.year * 12 + (date.month - 1) + amount;
  const year = Math.floor(total / 12);
  const month = (((total % 12) + 12) % 12) + 1;
  const day = Math.min(date.day, getDaysInMonth(year, month));
  return { year, month, day };
}

/** 0 = 周日 … 6 = 周六，使用 UTC 避免时区偏移 */
export function getWeekday(date: CalendarDateParts): number {
  return new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay();
}

export function getTodayParts(): CalendarDateParts {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

export function clampDateParts(
  date: CalendarDateParts,
  min: CalendarDateParts | null,
  max: CalendarDateParts | null,
): CalendarDateParts {
  if (min && compareDateParts(date, min) < 0) {
    return min;
  }
  if (max && compareDateParts(date, max) > 0) {
    return max;
  }
  return date;
}

export interface CalendarCell {
  date: CalendarDateParts;
  iso: string;
  inCurrentMonth: boolean;
}

/** 生成固定 6 周 × 7 天的月视图格子 */
export function buildMonthGrid(
  year: number,
  month: number,
  firstDayOfWeek: number,
): CalendarCell[][] {
  const firstOfMonth: CalendarDateParts = { year, month, day: 1 };
  const weekday = getWeekday(firstOfMonth);
  const offset = (weekday - firstDayOfWeek + 7) % 7;
  const start = addDays(firstOfMonth, -offset);
  const weeks: CalendarCell[][] = [];

  for (let week = 0; week < 6; week++) {
    const row: CalendarCell[] = [];
    for (let day = 0; day < 7; day++) {
      const date = addDays(start, week * 7 + day);
      row.push({
        date,
        iso: formatIsoDate(date),
        inCurrentMonth: date.month === month && date.year === year,
      });
    }
    weeks.push(row);
  }

  return weeks;
}

export function formatWeekdayLabels(
  locale: string,
  firstDayOfWeek: number,
): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  // 2023-01-01 是周日，用本地日期取星期文案
  return Array.from({ length: 7 }, (_, index) => {
    const weekday = (firstDayOfWeek + index) % 7;
    return formatter.format(new Date(2023, 0, 1 + weekday));
  });
}

export function formatMonthLabel(locale: string, month: number): string {
  return new Intl.DateTimeFormat(locale, { month: 'long' }).format(
    new Date(2023, month - 1, 1),
  );
}

export function formatYearLabel(locale: string, year: number): string {
  return new Intl.DateTimeFormat(locale, { year: 'numeric' }).format(
    new Date(year, 0, 1),
  );
}

export function formatMonthTitle(
  locale: string,
  year: number,
  month: number,
): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
  }).format(new Date(year, month - 1, 1));
}

export function isZhLocale(locale: string): boolean {
  return locale.trim().toLowerCase().startsWith('zh');
}

export function monthStart(year: number, month: number): CalendarDateParts {
  return { year, month, day: 1 };
}

export function monthEnd(year: number, month: number): CalendarDateParts {
  return { year, month, day: getDaysInMonth(year, month) };
}

/** 该月是否与 `[min, max]` 闭区间有交集 */
export function monthOverlapsRange(
  year: number,
  month: number,
  min: CalendarDateParts | null,
  max: CalendarDateParts | null,
): boolean {
  if (min && compareDateParts(monthEnd(year, month), min) < 0) {
    return false;
  }
  if (max && compareDateParts(monthStart(year, month), max) > 0) {
    return false;
  }
  return true;
}

/** 将月份钳制到指定年内、且与 `[min, max]` 有交集的最近合法月；该年全不可选时返回 `null` */
export function nearestMonthInYear(
  year: number,
  month: number,
  min: CalendarDateParts | null,
  max: CalendarDateParts | null,
): number | null {
  if (monthOverlapsRange(year, month, min, max)) {
    return month;
  }
  let best: number | null = null;
  for (let candidate = 1; candidate <= 12; candidate++) {
    if (monthOverlapsRange(year, candidate, min, max)) {
      if (
        best == null
        || Math.abs(candidate - month) < Math.abs(best - month)
      ) {
        best = candidate;
      }
    }
  }
  return best;
}

export function formatFullDateLabel(locale: string, date: CalendarDateParts): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(new Date(date.year, date.month - 1, date.day));
}

export function startOfWeek(
  date: CalendarDateParts,
  firstDayOfWeek: number,
): CalendarDateParts {
  const weekday = getWeekday(date);
  const offset = (weekday - firstDayOfWeek + 7) % 7;
  return addDays(date, -offset);
}

export function endOfWeek(
  date: CalendarDateParts,
  firstDayOfWeek: number,
): CalendarDateParts {
  return addDays(startOfWeek(date, firstDayOfWeek), 6);
}

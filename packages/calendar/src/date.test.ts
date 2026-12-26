import { describe, expect, it } from 'vitest';
import {
  addDays,
  addMonths,
  buildMonthGrid,
  compareDateParts,
  formatIsoDate,
  getDaysInMonth,
  getWeekday,
  formatMonthTitle,
  formatYearLabel,
  monthOverlapsRange,
  nearestMonthInYear,
  parseCalendarValue,
  parseIsoDate,
} from './date';

describe('calendar date utils', () => {
  it('parses ISO dates without timezone drift', () => {
    expect(parseIsoDate('1990-01-01')).toEqual({ year: 1990, month: 1, day: 1 });
    expect(parseIsoDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 });
    expect(parseIsoDate('2023-02-29')).toBeNull();
    expect(parseIsoDate('2024-13-01')).toBeNull();
    expect(formatIsoDate({ year: 2026, month: 3, day: 5 })).toBe('2026-03-05');
  });

  it('reads Date values using local calendar fields', () => {
    const local = new Date(2026, 0, 1);
    expect(parseCalendarValue(local)).toEqual({ year: 2026, month: 1, day: 1 });
    expect(parseCalendarValue('2026-12-26')).toEqual({ year: 2026, month: 12, day: 26 });
    expect(parseCalendarValue(null)).toBeNull();
  });

  it('adds days and months with month-end constrain', () => {
    expect(addDays({ year: 2024, month: 2, day: 28 }, 1)).toEqual({
      year: 2024,
      month: 2,
      day: 29,
    });
    expect(addMonths({ year: 2024, month: 1, day: 31 }, 1)).toEqual({
      year: 2024,
      month: 2,
      day: 29,
    });
    expect(getDaysInMonth(2023, 2)).toBe(28);
    expect(compareDateParts(
      { year: 2026, month: 1, day: 1 },
      { year: 2026, month: 1, day: 2 },
    )).toBeLessThan(0);
  });

  it('builds a 6x7 month grid starting from the configured weekday', () => {
    expect(getWeekday({ year: 2026, month: 12, day: 1 })).toBe(2);
    const weeks = buildMonthGrid(2026, 12, 1);
    expect(weeks).toHaveLength(6);
    expect(weeks[0]).toHaveLength(7);
    expect(weeks[0][0].iso).toBe('2026-11-30');
    expect(weeks[0][1].iso).toBe('2026-12-01');
    expect(weeks[0][1].inCurrentMonth).toBe(true);
  });

  it('formats year and month titles with the given locale', () => {
    expect(formatYearLabel('zh-CN', 2026)).toContain('2026');
    expect(formatMonthTitle('zh-CN', 2026, 12)).toMatch(/2026.*12|十二/);
    expect(formatMonthTitle('en-US', 2026, 12)).toBe('December 2026');
    expect(formatYearLabel('en-US', 2026)).toBe('2026');
  });

  it('detects whether a month overlaps the min/max range', () => {
    expect(monthOverlapsRange(2026, 11, { year: 2026, month: 12, day: 5 }, null)).toBe(false);
    expect(monthOverlapsRange(2026, 12, { year: 2026, month: 12, day: 5 }, null)).toBe(true);
    expect(monthOverlapsRange(2026, 12, null, { year: 2026, month: 11, day: 30 })).toBe(false);
  });

  it('clamps to the nearest valid month inside a year', () => {
    const min = { year: 2025, month: 6, day: 1 };
    const max = { year: 2026, month: 3, day: 31 };
    expect(nearestMonthInYear(2025, 2, min, max)).toBe(6);
    expect(nearestMonthInYear(2026, 10, min, max)).toBe(3);
    expect(nearestMonthInYear(2026, 2, min, max)).toBe(2);
  });
});

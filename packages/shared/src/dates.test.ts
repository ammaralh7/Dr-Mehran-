import { describe, expect, it } from '@jest/globals';

import { formatUsDate, fromIsoDate, monthsBetween, parseUsDate, toIsoDate } from './dates';

const today = new Date(2026, 11, 17); // Dec 17, 2026

describe('parseUsDate', () => {
  it('parses US dates with or without leading zeros', () => {
    expect(parseUsDate('03/04/2026', today)).toBe('2026-03-04');
    expect(parseUsDate('3/4/2026', today)).toBe('2026-03-04');
    expect(parseUsDate(' 12-17-2026 ', today)).toBe('2026-12-17');
    expect(parseUsDate('1.2.2025', today)).toBe('2025-01-02');
  });

  it('rejects impossible dates', () => {
    expect(parseUsDate('02/30/2026', today)).toBeNull();
    expect(parseUsDate('13/01/2026', today)).toBeNull();
    expect(parseUsDate('00/10/2026', today)).toBeNull();
  });

  it('rejects future dates and very old dates', () => {
    expect(parseUsDate('12/18/2026', today)).toBeNull();
    expect(parseUsDate('01/01/1989', today)).toBeNull();
  });

  it('rejects other formats', () => {
    expect(parseUsDate('2026-03-04', today)).toBeNull();
    expect(parseUsDate('March 4', today)).toBeNull();
    expect(parseUsDate('', today)).toBeNull();
  });
});

describe('ISO date helpers', () => {
  it('round-trips without time zone drift', () => {
    expect(toIsoDate(fromIsoDate('2026-03-04'))).toBe('2026-03-04');
    expect(formatUsDate('2026-03-04')).toBe('03/04/2026');
  });

  it('counts whole months', () => {
    expect(monthsBetween('2025-12-17', '2026-12-17')).toBe(12);
    expect(monthsBetween('2025-12-18', '2026-12-17')).toBe(11);
    expect(monthsBetween('2026-01-31', '2026-02-28')).toBe(0);
    expect(monthsBetween('2026-03-04', '2026-03-04')).toBe(0);
  });
});

import { describe, expect, it } from '@jest/globals';

import { a1cRange, formatA1c, validateA1c } from './a1c';
import { albuminuriaCategory, validateUacr } from './albuminuria';
import { byNewestTest, checkStatus } from './checkups';
import { summarizeLipids, toLipidValues, validateLipids } from './cholesterol';
import { kidneyRisk } from './kidney-risk';

describe('A: albuminuriaCategory (KDIGO)', () => {
  it.each([
    [0, 'A1'],
    [12, 'A1'],
    [29.9, 'A1'],
    [30, 'A2'],
    [299, 'A2'],
    [300, 'A3'],
    [2500, 'A3'],
  ] as const)('%p mg/g → %s', (uacr, category) => {
    expect(albuminuriaCategory(uacr)).toBe(category);
  });

  it('validates the value', () => {
    expect(validateUacr(25)).toEqual([]);
    expect(validateUacr(0)).toEqual([]);
    expect(validateUacr(NaN)).toHaveLength(1);
    expect(validateUacr(-1)).toHaveLength(1);
    expect(validateUacr(50000)).toHaveLength(1);
  });
});

describe('A + E: kidneyRisk (KDIGO heat map)', () => {
  it.each([
    ['G1', 'A1', 'low'],
    ['G2', 'A1', 'low'],
    ['G2', 'A2', 'moderate'],
    ['G1', 'A3', 'high'],
    ['G3a', 'A1', 'moderate'],
    ['G3a', 'A2', 'high'],
    ['G3a', 'A3', 'veryHigh'],
    ['G3b', 'A1', 'high'],
    ['G3b', 'A2', 'veryHigh'],
    ['G4', 'A1', 'veryHigh'],
    ['G5', 'A1', 'veryHigh'],
  ] as const)('%s + %s → %s', (gfr, albuminuria, risk) => {
    expect(kidneyRisk(gfr, albuminuria)).toBe(risk);
  });
});

describe('C: lipids', () => {
  const empty = { totalCholesterol: NaN, ldl: NaN, hdl: NaN, triglycerides: NaN };

  it('needs at least one value', () => {
    expect(validateLipids(empty)).toHaveLength(1);
    expect(validateLipids({ ...empty, ldl: 98 })).toEqual([]);
  });

  it('rejects implausible values', () => {
    expect(validateLipids({ ...empty, ldl: 9000 })).toHaveLength(1);
    expect(validateLipids({ ...empty, hdl: 0 })).toHaveLength(1);
  });

  it('summarizes the values entered, LDL first', () => {
    const values = toLipidValues({ totalCholesterol: 180, ldl: 98.4, hdl: NaN, triglycerides: 140 });
    expect(values).toEqual({ totalCholesterol: 180, ldl: 98, hdl: null, triglycerides: 140 });
    expect(summarizeLipids(values)).toBe('LDL 98 · Total 180 · TG 140');
  });
});

describe('D: a1cRange (ADA)', () => {
  it.each([
    [5.0, 'normal'],
    [5.6, 'normal'],
    [5.64, 'normal'], // rounds to 5.6
    [5.65, 'prediabetes'], // rounds to 5.7
    [5.7, 'prediabetes'],
    [6.4, 'prediabetes'],
    [6.5, 'diabetes'],
    [9.2, 'diabetes'],
  ] as const)('%p%% → %s', (a1c, range) => {
    expect(a1cRange(a1c)).toBe(range);
  });

  it('validates and formats', () => {
    expect(validateA1c(5.6)).toEqual([]);
    expect(validateA1c(56)).toHaveLength(1);
    expect(validateA1c(NaN)).toHaveLength(1);
    expect(formatA1c(6)).toBe('6.0%');
  });
});

describe('checkStatus', () => {
  it('flags missing and overdue checks', () => {
    expect(checkStatus(null, '2026-12-17')).toBe('missing');
    expect(checkStatus('2026-03-04', '2026-12-17')).toBe('current');
    expect(checkStatus('2025-12-18', '2026-12-17')).toBe('current');
    expect(checkStatus('2025-12-17', '2026-12-17')).toBe('overdue');
  });

  it('sorts newest test first, then newest saved', () => {
    const items = [
      { id: 'old', testDate: '2025-01-01', savedAt: '2026-12-01T00:00:00Z' },
      { id: 'new-a', testDate: '2026-06-01', savedAt: '2026-06-02T00:00:00Z' },
      { id: 'new-b', testDate: '2026-06-01', savedAt: '2026-06-03T00:00:00Z' },
    ];
    expect([...items].sort(byNewestTest).map((item) => item.id)).toEqual(['new-b', 'new-a', 'old']);
  });
});

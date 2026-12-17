/**
 * D: Diabetes, from the A1C blood test (%). American Diabetes Association
 * ranges, applied to the value rounded to one decimal as labs report it:
 *
 *   below 5.7%     below the prediabetes range
 *   5.7% – 6.4%    prediabetes range
 *   6.5% or more   diabetes range
 *
 * For people who already have diabetes these are not goals; their doctor
 * sets an individual A1C goal.
 */

export type A1cRange = 'normal' | 'prediabetes' | 'diabetes';

export const A1C_LIMITS = { min: 3, max: 20 } as const;

export function a1cRange(a1c: number): A1cRange {
  const value = Math.round(a1c * 10) / 10;
  if (value >= 6.5) return 'diabetes';
  if (value >= 5.7) return 'prediabetes';
  return 'normal';
}

export const A1C_RANGE_LABELS: Record<A1cRange, string> = {
  normal: 'Below the prediabetes range',
  prediabetes: 'Prediabetes range',
  diabetes: 'Diabetes range',
};

export function a1cSeverity(range: A1cRange): 'ok' | 'caution' {
  return range === 'normal' ? 'ok' : 'caution';
}

export function validateA1c(value: number): string[] {
  if (!Number.isFinite(value) || value < A1C_LIMITS.min || value > A1C_LIMITS.max) {
    return [`Enter your A1C as a percentage between ${A1C_LIMITS.min} and ${A1C_LIMITS.max}, e.g. 5.6.`];
  }
  return [];
}

export function formatA1c(a1c: number): string {
  return `${a1c.toFixed(1)}%`;
}

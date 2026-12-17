import { monthsBetween, type IsoDate } from '@dr-mehran/shared';

/**
 * How current each ABCDE check is. 12 months is a placeholder default for
 * Dr. Mehran to confirm; people with diabetes or kidney disease are usually
 * tested at least yearly, some more often.
 */
export const RECHECK_MONTHS = 12;

export type CheckStatus = 'missing' | 'current' | 'overdue';

export function checkStatus(lastTestDate: IsoDate | null, today: IsoDate): CheckStatus {
  if (lastTestDate == null) return 'missing';
  return monthsBetween(lastTestDate, today) >= RECHECK_MONTHS ? 'overdue' : 'current';
}

/** Newest first by test date, then by when it was saved. */
export function byNewestTest<T extends { testDate: IsoDate; savedAt: string }>(a: T, b: T): number {
  return b.testDate.localeCompare(a.testDate) || b.savedAt.localeCompare(a.savedAt);
}

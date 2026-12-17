/**
 * Calendar dates for lab results. Stored as 'YYYY-MM-DD' (no time, no
 * time zone) so a test taken on March 4 stays March 4 wherever the phone is.
 * Typed and shown in US order, MM/DD/YYYY.
 */

export type IsoDate = string;

export const EARLIEST_TEST_YEAR = 1990;

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

export function toIsoDate(date: Date): IsoDate {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Local midnight of an ISO calendar date. */
export function fromIsoDate(iso: IsoDate): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** "03/04/2026" for typing into a field. */
export function formatUsDate(iso: IsoDate): string {
  const [y, m, d] = iso.split('-');
  return `${m}/${d}/${y}`;
}

/** "Mar 4, 2026" for display. */
export function formatIsoDateLong(iso: IsoDate): string {
  return fromIsoDate(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Parses M/D/YYYY or MM/DD/YYYY (slashes, dashes or dots). Returns null when
 * the text is not a real calendar date, is in the future, or is before 1990.
 */
export function parseUsDate(text: string, today = new Date()): IsoDate | null {
  const match = /^\s*(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})\s*$/.exec(text);
  if (!match) return null;
  const [month, day, year] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  const real = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  if (!real || year < EARLIEST_TEST_YEAR) return null;
  const iso = toIsoDate(date);
  return iso > toIsoDate(today) ? null : iso;
}

/** Whole months between two ISO dates (negative if `to` is earlier). */
export function monthsBetween(from: IsoDate, to: IsoDate): number {
  const a = fromIsoDate(from);
  const b = fromIsoDate(to);
  let months = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  if (b.getDate() < a.getDate()) months -= 1;
  return months;
}

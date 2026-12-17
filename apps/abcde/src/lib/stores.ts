import { createPersistedStore, newId, type IsoDate, type PersistedStore } from '@dr-mehran/shared';

import type { BpReading } from './bp';
import { byNewestTest } from './checkups';
import type { LipidValues } from './cholesterol';
import type { CreatinineUnit, Sex } from './egfr';

/** Fields every lab result has. */
export interface LabResult {
  id: string;
  /** Date of the blood or urine test, from the lab report. */
  testDate: IsoDate;
  /** ISO timestamp of when it was entered in the app. */
  savedAt: string;
}

export type LabFields<T extends LabResult> = Omit<T, 'id' | 'savedAt'>;

// A: Albuminuria
export interface UacrResult extends LabResult {
  /** Urine albumin-to-creatinine ratio, mg/g. */
  uacr: number;
}

// B: Blood pressure (home readings, timestamped when logged)
export const bpReadingsStore = createPersistedStore<BpReading[]>('b.readings.v1', []);

// C: Cholesterol
export interface LipidResult extends LabResult, LipidValues {}

// D: Diabetes
export interface A1cResult extends LabResult {
  /** A1C, %. */
  a1c: number;
}

// E: eGFR
export interface EgfrResult extends LabResult {
  /** eGFR in mL/min/1.73 m² (unrounded when calculated). */
  egfr: number;
  /** The lab report showed ">" (e.g. ">60"). */
  greaterThan: boolean;
  /** Present when the app calculated eGFR from creatinine. */
  calculatedFrom?: { creatinine: number; unit: CreatinineUnit; age: number; sex: Sex };
}

export const uacrStore = createPersistedStore<UacrResult[]>('a.uacr.v1', []);
export const lipidStore = createPersistedStore<LipidResult[]>('c.lipids.v1', []);
export const a1cStore = createPersistedStore<A1cResult[]>('d.a1c.v1', []);
export const egfrStore = createPersistedStore<EgfrResult[]>('e.egfr.v2', []);

/** Saves a lab result and keeps the list sorted newest test first. */
export function addLabResult<T extends LabResult>(store: PersistedStore<T[]>, fields: LabFields<T>): T {
  const result = { ...fields, id: newId(), savedAt: new Date().toISOString() } as T;
  store.set((results) => [...results, result].sort(byNewestTest));
  return result;
}

export function removeById<T extends { id: string }>(store: PersistedStore<T[]>, id: string) {
  store.set((items) => items.filter((item) => item.id !== id));
}

export function addReading(reading: Omit<BpReading, 'id' | 'at'>, at = new Date()): BpReading {
  const saved: BpReading = { ...reading, id: newId(), at: at.toISOString() };
  bpReadingsStore.set((readings) => [saved, ...readings].sort((a, b) => b.at.localeCompare(a.at)));
  return saved;
}

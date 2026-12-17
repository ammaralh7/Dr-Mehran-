/**
 * KDIGO risk of kidney disease progression, from the GFR category (E) and
 * the albuminuria category (A). This is the standard KDIGO "heat map":
 *
 *            A1          A2          A3
 *   G1, G2   low         moderate    high
 *   G3a      moderate    high        very high
 *   G3b      high        very high   very high
 *   G4, G5   very high   very high   very high
 */
import type { AlbuminuriaCategory } from './albuminuria';
import type { GfrCategory } from './egfr';

export type KidneyRisk = 'low' | 'moderate' | 'high' | 'veryHigh';

const GRID: Record<GfrCategory, Record<AlbuminuriaCategory, KidneyRisk>> = {
  G1: { A1: 'low', A2: 'moderate', A3: 'high' },
  G2: { A1: 'low', A2: 'moderate', A3: 'high' },
  G3a: { A1: 'moderate', A2: 'high', A3: 'veryHigh' },
  G3b: { A1: 'high', A2: 'veryHigh', A3: 'veryHigh' },
  G4: { A1: 'veryHigh', A2: 'veryHigh', A3: 'veryHigh' },
  G5: { A1: 'veryHigh', A2: 'veryHigh', A3: 'veryHigh' },
};

export function kidneyRisk(gfr: GfrCategory, albuminuria: AlbuminuriaCategory): KidneyRisk {
  return GRID[gfr][albuminuria];
}

export const KIDNEY_RISK_LABELS: Record<KidneyRisk, string> = {
  low: 'Low risk',
  moderate: 'Moderately increased risk',
  high: 'High risk',
  veryHigh: 'Very high risk',
};

export function kidneyRiskSeverity(risk: KidneyRisk): 'ok' | 'caution' | 'urgent' {
  return risk === 'low' ? 'ok' : risk === 'moderate' ? 'caution' : 'urgent';
}

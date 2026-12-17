/**
 * A: Albuminuria, from the urine albumin-to-creatinine ratio (UACR) in
 * mg/g, the unit US labs report. KDIGO albuminuria categories:
 *
 *   A1  < 30 mg/g      normal to mildly increased
 *   A2  30–299 mg/g    moderately increased
 *   A3  ≥ 300 mg/g     severely increased
 */

export type AlbuminuriaCategory = 'A1' | 'A2' | 'A3';

export const UACR_MAX_MG_G = 20000;

export function albuminuriaCategory(uacrMgG: number): AlbuminuriaCategory {
  if (uacrMgG >= 300) return 'A3';
  if (uacrMgG >= 30) return 'A2';
  return 'A1';
}

export const ALBUMINURIA_LABELS: Record<AlbuminuriaCategory, string> = {
  A1: 'Normal to mildly increased',
  A2: 'Moderately increased',
  A3: 'Severely increased',
};

export function albuminuriaSeverity(category: AlbuminuriaCategory): 'ok' | 'caution' | 'urgent' {
  return category === 'A1' ? 'ok' : category === 'A2' ? 'caution' : 'urgent';
}

export function validateUacr(value: number): string[] {
  if (!Number.isFinite(value) || value < 0 || value > UACR_MAX_MG_G) {
    return ['Enter your urine albumin-to-creatinine ratio (UACR) in mg/g, from your lab report.'];
  }
  return [];
}

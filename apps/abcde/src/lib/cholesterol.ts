/**
 * C: Cholesterol, from a lipid panel in mg/dL. There are no in-app
 * categories: the right LDL goal depends on each person's overall heart
 * risk, so the app records results and points people to their doctor.
 */

export interface LipidValues {
  totalCholesterol: number | null;
  ldl: number | null;
  hdl: number | null;
  triglycerides: number | null;
}

export type LipidKey = keyof LipidValues;

export const LIPID_FIELDS: { key: LipidKey; label: string; min: number; max: number }[] = [
  { key: 'ldl', label: 'LDL ("bad") cholesterol', min: 10, max: 500 },
  { key: 'hdl', label: 'HDL ("good") cholesterol', min: 5, max: 200 },
  { key: 'totalCholesterol', label: 'Total cholesterol', min: 50, max: 800 },
  { key: 'triglycerides', label: 'Triglycerides', min: 10, max: 10000 },
];

/** Typed values, NaN for fields left empty. */
export type LipidInput = Record<LipidKey, number>;

export function validateLipids(input: LipidInput): string[] {
  const errors: string[] = [];
  let anyEntered = false;
  for (const field of LIPID_FIELDS) {
    const value = input[field.key];
    if (Number.isNaN(value)) continue;
    anyEntered = true;
    if (!Number.isFinite(value) || value < field.min || value > field.max) {
      errors.push(`Enter ${field.label} between ${field.min} and ${field.max} mg/dL, or leave it empty.`);
    }
  }
  if (!anyEntered) {
    errors.push('Enter at least one result from your lipid panel.');
  }
  return errors;
}

export function toLipidValues(input: LipidInput): LipidValues {
  const value = (n: number) => (Number.isNaN(n) ? null : Math.round(n));
  return {
    totalCholesterol: value(input.totalCholesterol),
    ldl: value(input.ldl),
    hdl: value(input.hdl),
    triglycerides: value(input.triglycerides),
  };
}

/** One-line summary, LDL first: "LDL 98 · HDL 52 · Total 180 · TG 140". */
export function summarizeLipids(values: LipidValues): string {
  const parts: string[] = [];
  if (values.ldl != null) parts.push(`LDL ${values.ldl}`);
  if (values.hdl != null) parts.push(`HDL ${values.hdl}`);
  if (values.totalCholesterol != null) parts.push(`Total ${values.totalCholesterol}`);
  if (values.triglycerides != null) parts.push(`TG ${values.triglycerides}`);
  return parts.join(' · ');
}

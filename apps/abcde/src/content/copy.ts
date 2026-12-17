/**
 * Patient-facing medical wording.
 *
 * DRAFT: every string in this file must be reviewed and approved by
 * Dr. Mehran (or another licensed clinician) before release. Keeping it in
 * one place makes that review a single-file job.
 *
 * The ABCDE checklist follows the European Renal Association's "Strong
 * Kidneys" ABCDE campaign (Albuminuria, Blood pressure, Cholesterol,
 * Diabetes, eGFR). Cite it in the app's About page; do not use ERA logos.
 */
import type { A1cRange } from '@/lib/a1c';
import type { AlbuminuriaCategory } from '@/lib/albuminuria';
import type { BpCategory } from '@/lib/bp';
import type { GfrCategory } from '@/lib/egfr';
import type { KidneyRisk } from '@/lib/kidney-risk';

export const DISCLAIMER =
  'Kidney ABCDE is for information and self-tracking. It does not diagnose conditions or replace advice from your doctor. In an emergency, call 911.';

export const HOME_INTRO =
  'Kidney disease usually has no symptoms until it is advanced. These five checks find it early. Ask your doctor about each one.';

export type Letter = 'a' | 'b' | 'c' | 'd' | 'e';

export interface LetterInfo {
  letter: string;
  name: string;
  /** The test to ask for. */
  test: string;
  what: string;
  why: string;
  /** Shown on the home screen when there is no result yet. */
  ask: string;
}

export const LETTERS: Record<Letter, LetterInfo> = {
  a: {
    letter: 'A',
    name: 'Albuminuria',
    test: 'Urine albumin-to-creatinine ratio (UACR)',
    what: 'A urine test that measures albumin, a protein. Healthy kidneys keep albumin in the blood.',
    why: 'Albumin in the urine is often the earliest sign of kidney damage, before kidney function drops.',
    ask: 'Ask your doctor for a urine albumin test (UACR).',
  },
  b: {
    letter: 'B',
    name: 'Blood pressure',
    test: 'Blood pressure reading, at home or at the clinic',
    what: 'The force of blood against your artery walls, shown as two numbers, such as 120/80.',
    why: 'High blood pressure damages the small blood vessels in the kidneys, and kidney disease raises blood pressure.',
    ask: 'Log a reading from your home monitor.',
  },
  c: {
    letter: 'C',
    name: 'Cholesterol',
    test: 'Lipid panel (blood test)',
    what: 'Measures fats in your blood, including LDL ("bad") and HDL ("good") cholesterol.',
    why: 'People with kidney disease have a much higher risk of heart attack and stroke. Lowering cholesterol reduces that risk.',
    ask: 'Ask your doctor for a lipid panel.',
  },
  d: {
    letter: 'D',
    name: 'Diabetes',
    test: 'A1C (blood test)',
    what: 'Shows your average blood sugar over the past 2 to 3 months.',
    why: 'Diabetes is the leading cause of kidney failure in the US. Keeping blood sugar in range protects your kidneys.',
    ask: 'Ask your doctor for an A1C test.',
  },
  e: {
    letter: 'E',
    name: 'eGFR',
    test: 'Blood creatinine test (eGFR is usually on the report)',
    what: 'Estimates how well your kidneys filter waste from your blood.',
    why: 'A lower eGFR means the kidneys are not filtering as well as they should.',
    ask: 'eGFR is usually part of routine blood work. Ask your doctor for your result.',
  },
};

export const OVERDUE_NOTE = 'Last checked over a year ago. Ask your doctor if it is time to recheck.';

// A: Albuminuria
export const ALBUMINURIA_GUIDANCE: Record<AlbuminuriaCategory, string> = {
  A1: 'This is in the normal range (under 30 mg/g).',
  A2: 'This is moderately increased. Talk to your doctor, who may repeat the test and discuss treatment that protects your kidneys.',
  A3: 'This is severely increased. Talk to your doctor soon about this result and treatment that protects your kidneys.',
};

export const ALBUMINURIA_NOTE =
  'Exercise, fever or an infection can raise a single result, so doctors confirm with repeat tests.';

// B: Blood pressure
export const BP_GUIDANCE: Record<BpCategory, string> = {
  normal: 'This reading is in the normal range.',
  elevated:
    'This reading is elevated. Healthy habits, such as less sodium, regular activity and the DASH eating plan, can help keep it from rising.',
  stage1:
    'This reading is in the stage 1 range. One reading is not a diagnosis. Keep measuring on different days and share your readings with your doctor.',
  stage2: 'This reading is in the stage 2 range. If your readings stay this high, talk to your doctor soon.',
  severe: 'This reading is very high. Follow the steps below.',
};

/** Based on American Heart Association advice for readings above 180/120. */
export const SEVERE_READING = {
  title: 'Your reading is very high',
  steps: [
    'Sit quietly for 5 minutes, then measure again.',
    'If it is still above 180/120, contact your doctor right away.',
  ],
  emergency:
    'Call 911 now if you also have chest pain, shortness of breath, back pain, numbness or weakness, a change in vision, or difficulty speaking.',
};

export const MEASURE_TIPS = [
  'Avoid caffeine, exercise and smoking for 30 minutes before.',
  'Sit with your back supported and feet flat for 5 minutes.',
  'Rest your arm on a table with the cuff at heart level, on bare skin.',
  'Take 2 readings, 1 minute apart, and log both.',
];

export const AVERAGE_NOTE =
  'Doctors look at the average of readings taken on several days, not at single readings.';

// C: Cholesterol
export const CHOLESTEROL_GUIDANCE =
  'Your cholesterol goal depends on your overall risk of heart disease. Ask your doctor what your LDL goal is and whether a cholesterol-lowering medicine is right for you.';

// D: Diabetes
export const A1C_GUIDANCE: Record<A1cRange, string> = {
  normal: 'This is below the prediabetes range (under 5.7%).',
  prediabetes:
    'This is in the prediabetes range (5.7% to 6.4%). Healthy eating, regular activity and weight loss can lower it. Talk to your doctor.',
  diabetes:
    'This is in the diabetes range (6.5% or higher). If you have diabetes, your doctor will set your A1C goal; for many adults it is below 7%.',
};

// E: eGFR
export const EGFR_GUIDANCE: Record<GfrCategory, string> = {
  G1: 'This is in the normal range. eGFR alone does not rule out kidney disease, so the urine albumin test (A) matters too.',
  G2: 'This is mildly below the typical range, which is common with age. The urine albumin test (A) helps complete the picture.',
  G3a: 'This is moderately decreased. Talk to your doctor about this result, especially if it is new or lower than before.',
  G3b: 'This is moderately to severely decreased. Talk to your doctor about this result soon, especially if it is new or lower than before.',
  G4: 'This is severely decreased. If your doctor has not already discussed this result with you, contact them promptly.',
  G5: 'This is in the kidney failure range. If your doctor has not already discussed this result with you, contact them promptly.',
};

export const EGFR_ABOVE_60_GUIDANCE =
  'Your report shows above 60, which is normal or only mildly decreased. eGFR alone does not rule out kidney disease, so the urine albumin test (A) matters too.';

export const EGFR_LIMITATIONS =
  'Calculated with the CKD-EPI 2021 creatinine equation for adults. It is less accurate during a sudden illness, in pregnancy, and for people with very high or very low muscle mass.';

// A + E: combined kidney risk
export const KIDNEY_RISK_GUIDANCE: Record<KidneyRisk, string> = {
  low: 'If you have no other signs of kidney damage, these results do not suggest kidney disease.',
  moderate: 'Talk to your doctor about these results and how often to repeat your tests.',
  high: 'Talk to your doctor about these results and treatment to protect your kidneys.',
  veryHigh: 'Talk to your doctor soon about these results, if you have not already.',
};

export const KIDNEY_RISK_NOTE =
  'Based on the KDIGO risk chart, which combines your latest A (albuminuria) and E (eGFR) results. Kidney disease is diagnosed only when results stay abnormal for at least 3 months.';

export const KIDNEY_RISK_MISSING =
  'Add an A (urine albumin) and an E (eGFR) result to see your combined kidney risk.';

// Learn
export interface LearnTopic {
  title: string;
  summary: string;
}

/** Planned education topics by letter. Full articles will be written with Dr. Mehran. */
export const LEARN_TOPICS: { heading: string; topics: LearnTopic[] }[] = [
  {
    heading: 'Kidney basics',
    topics: [
      {
        title: 'What your kidneys do',
        summary: 'How kidneys filter blood, balance fluids and minerals, and help control blood pressure.',
      },
      {
        title: 'The ABCDE of kidney health',
        summary: 'Why these five checks find kidney disease early, and how to ask your doctor for them.',
      },
    ],
  },
  {
    heading: 'A · Albuminuria',
    topics: [
      {
        title: 'Protein in your urine',
        summary: 'What the UACR test shows, and the medicines that lower albumin and protect the kidneys.',
      },
    ],
  },
  {
    heading: 'B · Blood pressure',
    topics: [
      {
        title: 'Measuring your blood pressure at home',
        summary: 'Choosing a validated monitor, getting the cuff size right, and when to measure.',
      },
      {
        title: 'Eating to lower blood pressure',
        summary: 'The DASH eating plan and cutting back on sodium.',
      },
    ],
  },
  {
    heading: 'C · Cholesterol',
    topics: [
      {
        title: 'Cholesterol, your heart and your kidneys',
        summary: 'Why kidney disease raises heart risk, and how cholesterol treatment helps.',
      },
    ],
  },
  {
    heading: 'D · Diabetes',
    topics: [
      {
        title: 'Diabetes and your kidneys',
        summary: 'How high blood sugar damages the kidneys, and the medicines that protect them.',
      },
    ],
  },
  {
    heading: 'E · eGFR',
    topics: [
      {
        title: 'Understanding eGFR and kidney stages',
        summary: 'What your eGFR number means and what the stages G1 to G5 are.',
      },
      {
        title: 'Medicines and your kidneys',
        summary: 'Common medicines, including some pain relievers, that can affect kidney function.',
      },
    ],
  },
];

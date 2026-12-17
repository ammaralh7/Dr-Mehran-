import type { AppTheme } from '@dr-mehran/shared';
import { useColorScheme } from 'react-native';

/**
 * Kidney ABCDE palette (teal). Placeholder brand colors until Dr. Mehran's
 * branding is decided; every text pairing meets WCAG AA contrast.
 */
export const AppPalette: AppTheme = {
  light: {
    text: '#11181C',
    textSecondary: '#5A6570',
    background: '#FFFFFF',
    backgroundElement: '#F1F5F6',
    backgroundSelected: '#DDE7E9',
    border: '#D4DDE0',
    tint: '#0E7C86',
    onTint: '#FFFFFF',
    caution: '#8A5A00',
    cautionBackground: '#FFF4DB',
    urgent: '#B42318',
    urgentBackground: '#FDECEA',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#A4AEB5',
    background: '#0B0F10',
    backgroundElement: '#182022',
    backgroundSelected: '#243033',
    border: '#2C393C',
    tint: '#5CC8D2',
    onTint: '#00262A',
    caution: '#F5C260',
    cautionBackground: '#33270C',
    urgent: '#FF8A80',
    urgentBackground: '#3A1512',
  },
};

/**
 * Blood pressure chart series: categorical slots 1 (blue) and 2 (orange)
 * of the validated data-viz palette, stepped separately for each mode and
 * checked against the card surfaces above for color-blind separation.
 * Light-mode orange is just under 3:1 contrast, so the chart carries
 * direct value labels and the readings history serves as its table view.
 */
const CHART_COLORS = {
  light: { systolic: '#2a78d6', diastolic: '#eb6834' },
  dark: { systolic: '#3987e5', diastolic: '#d95926' },
} as const;

export function useChartColors() {
  return CHART_COLORS[useColorScheme() === 'dark' ? 'dark' : 'light'];
}

import {
  Card,
  Radius,
  Spacing,
  ThemedText,
  formatUsDate,
  parseUsDate,
  toIsoDate,
  useTheme,
  type IsoDate,
} from '@dr-mehran/shared';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { LETTERS, type Letter } from '@/content/copy';

export type Tone = 'neutral' | 'caution' | 'urgent';

/** Maps a result's severity to a card tone. */
export function toneFor(severity: 'ok' | 'caution' | 'urgent'): Tone {
  return severity === 'ok' ? 'neutral' : severity;
}

export function LetterBadge({ letter, size = 40 }: { letter: Letter; size?: number }) {
  const theme = useTheme();
  return (
    <View
      accessible={false}
      style={[
        styles.badge,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: theme.tint },
      ]}>
      <ThemedText style={{ color: theme.onTint, fontSize: size * 0.48, lineHeight: size * 0.6, fontWeight: 700 }}>
        {LETTERS[letter].letter}
      </ThemedText>
    </View>
  );
}

/** What this check is, which test to ask for, and why it matters. */
export function LetterIntro({ letter }: { letter: Letter }) {
  const info = LETTERS[letter];
  return (
    <Card>
      <View style={styles.introHeader}>
        <LetterBadge letter={letter} />
        <View style={styles.flex}>
          <ThemedText type="heading" accessibilityRole="header">
            {info.name}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Test: {info.test}
          </ThemedText>
        </View>
      </View>
      <ThemedText>{info.what}</ThemedText>
      <ThemedText>{info.why}</ThemedText>
    </Card>
  );
}

/** A tappable home-screen row for one ABCDE letter. */
export function LetterRow({
  letter,
  summary,
  status,
  tone = 'neutral',
  onPress,
}: {
  letter: Letter;
  summary: string | null;
  status: string;
  tone?: Tone;
  onPress: () => void;
}) {
  const theme = useTheme();
  const info = LETTERS[letter];
  const background =
    tone === 'caution'
      ? theme.cautionBackground
      : tone === 'urgent'
        ? theme.urgentBackground
        : theme.backgroundElement;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${info.letter}, ${info.name}. ${summary ?? 'No result yet'}. ${status}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, { backgroundColor: background }, pressed && styles.pressed]}>
      <LetterBadge letter={letter} />
      <View style={styles.flex}>
        <ThemedText type="heading">{info.name}</ThemedText>
        {summary ? <ThemedText type="smallBold">{summary}</ThemedText> : null}
        <ThemedText type="small" themeColor="textSecondary">
          {status}
        </ThemedText>
      </View>
      <ThemedText type="heading" themeColor="textSecondary" accessible={false}>
        ›
      </ThemedText>
    </Pressable>
  );
}

export interface HistoryItem {
  id: string;
  value: string;
  title: string;
  detail: string;
  deleteLabel: string;
}

export function HistoryList({
  items,
  emptyText,
  onDelete,
}: {
  items: HistoryItem[];
  emptyText: string;
  onDelete: (id: string) => void;
}) {
  const theme = useTheme();
  return (
    <Card>
      <ThemedText type="heading">History</ThemedText>
      {items.length === 0 ? (
        <ThemedText type="small" themeColor="textSecondary">
          {emptyText}
        </ThemedText>
      ) : (
        items.map((item) => (
          <View key={item.id} style={[styles.historyRow, { borderTopColor: theme.border }]}>
            <ThemedText type="heading" style={styles.historyValue}>
              {item.value}
            </ThemedText>
            <View style={styles.flex}>
              <ThemedText type="smallBold">{item.title}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {item.detail}
              </ThemedText>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={item.deleteLabel}
              hitSlop={12}
              onPress={() => onDelete(item.id)}>
              <ThemedText type="smallBold" themeColor="tint">
                Delete
              </ThemedText>
            </Pressable>
          </View>
        ))
      )}
    </Card>
  );
}

export function ErrorList({ errors }: { errors: string[] }) {
  return (
    <>
      {errors.map((error) => (
        <ThemedText key={error} type="small" themeColor="urgent" accessibilityLiveRegion="polite">
          {error}
        </ThemedText>
      ))}
    </>
  );
}

export const DATE_ERROR = 'Enter the test date as MM/DD/YYYY. It cannot be in the future.';

function todayText(): string {
  return formatUsDate(toIsoDate(new Date()));
}

/** State for a "Date of test" field, starting at today. */
export function useTestDate() {
  const [text, setText] = useState(todayText);
  return {
    text,
    setText,
    parse: (): IsoDate | null => parseUsDate(text),
    reset: () => setText(todayText()),
  };
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <ThemedText type="heading" accessibilityRole="header">
        {title}
      </ThemedText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  introHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Radius.large,
  },
  pressed: {
    opacity: 0.75,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingTop: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  historyValue: {
    minWidth: 64,
    fontVariant: ['tabular-nums'],
  },
  section: {
    gap: Spacing.two,
  },
});

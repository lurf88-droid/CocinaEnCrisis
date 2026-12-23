import { ReactNode, useMemo } from 'react';
import { StyleSheet } from 'react-native';

import { AppText } from '../AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  children: ReactNode;
};

export function RusticTitle({ children }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  return <AppText style={styles.title}>{children}</AppText>;
}

export function RusticSubtitle({ children }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  return <AppText style={styles.subtitle}>{children}</AppText>;
}

export function RusticBody({ children }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  return <AppText style={styles.body}>{children}</AppText>;
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    title: {
      color: theme.text,
      fontSize: 34,
      fontWeight: '900',
      lineHeight: 48,
      letterSpacing: 0.3,
      includeFontPadding: false,
    },
    subtitle: {
      color: theme.accent,
      fontSize: 22,
      fontWeight: '800',
      lineHeight: 30,
    },
    body: {
      color: theme.text,
      fontSize: 16,
      lineHeight: 26,
    },
  });
import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import type { ReactNode } from 'react';

import { AppText } from './AppText';
import { Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function AppSection({ title, subtitle, children }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <AppText variant="subtitle" style={styles.title}>
        {title}
      </AppText>
      {subtitle && <AppText style={styles.subtitle}>{subtitle}</AppText>}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      marginTop: Spacing.xl,
    },
    title: {
      color: theme.text,
      marginBottom: Spacing.md,
    },
    subtitle: {
      color: theme.accent,
      marginBottom: Spacing.sm,
    },
    content: {
      gap: Spacing.md,
    },
  });
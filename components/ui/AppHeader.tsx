import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppText } from './AppText';
import { Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  emoji?: string;
  title: string;
  subtitle?: string;
};

export function AppHeader({ emoji, title, subtitle }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <AppText variant="title" style={styles.title}>
        {emoji} {title}
      </AppText>

      {subtitle && <AppText style={styles.subtitle}>{subtitle}</AppText>}
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      marginBottom: Spacing.xl,
    },
    title: {
      color: theme.text,
    },
    subtitle: {
      marginTop: Spacing.sm,
      color: theme.textMuted,
      lineHeight: 22,
    },
  });
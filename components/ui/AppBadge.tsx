import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppText } from './AppText';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  text: string;
};

export function AppBadge({ text }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.badge}>
      <AppText style={styles.text}>{text}</AppText>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    badge: {
      alignSelf: 'flex-start',
      paddingHorizontal: Spacing.md,
      paddingVertical: 6,
      borderRadius: Radius.pill,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    text: {
      color: theme.accent,
      fontWeight: '900',
      fontSize: 13,
    },
  });
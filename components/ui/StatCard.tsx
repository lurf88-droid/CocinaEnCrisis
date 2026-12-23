import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from './AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  icon: string;
  value: string | number;
  label: string;
};

export function StatCard({ icon, value, label }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.card}>
      <AppText style={styles.icon}>{icon}</AppText>
      <AppText style={styles.value}>{value}</AppText>
      <AppText style={styles.label}>{label}</AppText>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      flex: 1,
      minHeight: 120,
      padding: 18,
      borderRadius: 28,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOpacity: 0.28,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 8,
    },
    icon: {
      fontSize: 28,
      marginBottom: 8,
    },
    value: {
      color: theme.text,
      fontSize: 26,
      fontWeight: '900',
    },
    label: {
      marginTop: 4,
      color: theme.textMuted,
      fontSize: 13,
      textAlign: 'center',
    },
  });
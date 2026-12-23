import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppText } from './AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  icon: string;
  value: string | number;
  label: string;
};

export function AppStat({ icon, value, label }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <AppText style={styles.icon}>{icon}</AppText>
      <AppText style={styles.value}>{value}</AppText>
      <AppText style={styles.label}>{label}</AppText>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
    },
    icon: {
      fontSize: 24,
      marginBottom: 6,
    },
    value: {
      color: theme.text,
      fontSize: 34,
      fontWeight: '900',
    },
    label: {
      color: theme.accent,
      fontSize: 13,
      fontWeight: '800',
      textAlign: 'center',
      marginTop: 4,
    },
  });
import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  razones: string[];
  resumen: string[];
};

export function ChefDecisionCard({ razones, resumen }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.card}>
      <AppText style={styles.title}>👨‍🍳 Decisión del Chef</AppText>
      <AppText style={styles.subtitle}>
        Analicé tus ingredientes, presupuesto y tiempo
      </AppText>

      <View style={styles.section}>
        {razones.map((item, index) => (
          <AppText key={index} style={styles.text}>{item}</AppText>
        ))}
      </View>

      <View style={styles.divider} />

      <View>
        {resumen.map((item, index) => (
          <AppText key={index} style={styles.text}>{item}</AppText>
        ))}
      </View>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
      marginTop: 16,
    },
    title: {
      color: theme.accent,
      fontSize: 20,
      fontWeight: '900',
    },
    subtitle: {
      color: theme.accent,
      marginTop: 6,
      fontSize: 14,
    },
    section: {
      marginTop: 14,
      gap: 6,
    },
    text: {
      color: theme.text,
      fontSize: 14,
      fontWeight: '700',
    },
    divider: {
      height: 1,
      backgroundColor: theme.cardBorder,
      marginVertical: 14,
    },
  });
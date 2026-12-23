import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  disponibles: number;
  total: number;
  faltantes: string[];
};

export function PantryProgressCard({ disponibles, total, faltantes }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const porcentaje = total > 0 ? Math.round((disponibles / total) * 100) : 0;

  return (
    <View style={styles.card}>
      <AppText style={styles.title}>🧺 Estado de tu despensa</AppText>

      <View style={styles.bar}>
        <View style={[styles.fill, { width: `${porcentaje}%` }]} />
      </View>

      <AppText style={styles.text}>
        {disponibles} de {total} ingredientes disponibles
      </AppText>

      {faltantes.length > 0 && (
        <AppText style={styles.missing}>🔥 Falta: {faltantes.join(', ')}</AppText>
      )}
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 22,
      padding: 20,
      marginBottom: 20,
    },
    title: {
      color: theme.accent,
      fontSize: 18,
      fontWeight: '900',
    },
    bar: {
      height: 10,
      backgroundColor: theme.divider,
      borderRadius: 20,
      marginTop: 16,
      overflow: 'hidden',
    },
    fill: {
      height: '100%',
      backgroundColor: theme.success,
      borderRadius: 20,
    },
    text: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '800',
      marginTop: 14,
    },
    missing: {
      color: theme.accent,
      fontSize: 15,
      fontWeight: '900',
      marginTop: 8,
    },
  });
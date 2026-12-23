import { useMemo } from 'react';
import { StyleSheet } from 'react-native';

import { AppCard } from '@/components/ui/AppCard';
import { AppText } from '@/components/ui/AppText';
import { Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  recetas: number;
};

export function ChefLevelCard({ recetas }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  let nivel = '🌱 Explorador de cocina';
  let mensaje = 'Tu aventura apenas comienza.';

  if (recetas >= 1) {
    nivel = '🍳 Cocinero comenzando';
    mensaje = 'Ya diste tus primeros pasos.';
  }
  if (recetas >= 5) {
    nivel = '👨‍🍳 Cocinero en progreso';
    mensaje = 'Chef Luna empieza a conocerte.';
  }
  if (recetas >= 15) {
    nivel = '🔥 Aprendiz del Chef Luna';
    mensaje = 'Tu técnica sigue creciendo.';
  }
  if (recetas >= 30) {
    nivel = '⭐ Maestro de cocina';
    mensaje = 'Has dominado muchas recetas.';
  }

  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>👨‍🍳 Nivel Chef Luna</AppText>
      <AppText style={styles.level}>{nivel}</AppText>
      <AppText style={styles.text}>{mensaje}</AppText>
      <AppText style={styles.count}>🔥 {recetas} recetas preparadas</AppText>
    </AppCard>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: Spacing.lg,
      backgroundColor: theme.card,
      borderColor: theme.cardBorder,
    },
    title: {
      color: theme.text,
      fontSize: 20,
      fontWeight: '900',
    },
    level: {
      marginTop: Spacing.md,
      color: theme.accent,
      fontSize: 18,
      fontWeight: '900',
    },
    text: {
      marginTop: Spacing.sm,
      color: theme.textMuted,
    },
    count: {
      marginTop: Spacing.md,
      color: theme.accent,
      fontWeight: '800',
    },
  });
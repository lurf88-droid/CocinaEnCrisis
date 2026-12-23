import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppCard } from '@/components/ui/AppCard';
import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { Radius, Spacing } from '@/constants/theme';

type Props = {
  mensaje: string;
  receta?: string;
};

export function MiCocinaHero({ mensaje, receta }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <AppText style={styles.avatar}>👨‍🍳</AppText>
        <View>
          <AppText style={styles.title}>Chef Luna</AppText>
          <AppText style={styles.subtitle}>Tu asistente de cocina</AppText>
        </View>
      </View>

      <AppText style={styles.message}>Hola Fernando 👋</AppText>

      {receta && (
        <View style={styles.recipeBox}>
          <AppText style={styles.recipeTitle}>🔥 Mi recomendación de hoy:</AppText>
          <AppText style={styles.recipe}>{receta}</AppText>
          <AppText style={styles.reason}>Tienes todo para preparar algo rico hoy.</AppText>
        </View>
      )}
    </AppCard>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderColor: theme.cardBorder,
      borderRadius: Radius.xl,
      padding: Spacing.lg,
      marginBottom: Spacing.lg,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    avatar: {
      fontSize: 45,
      marginRight: Spacing.md,
    },
    title: {
      color: theme.accent,
      fontSize: 24,
      fontWeight: '900',
    },
    subtitle: {
      color: theme.textMuted,
      fontSize: 14,
    },
    message: {
      marginTop: Spacing.lg,
      color: theme.text,
      fontSize: 17,
      lineHeight: 26,
    },
    recipeBox: {
      marginTop: Spacing.lg,
      backgroundColor: theme.inputBg,
      padding: Spacing.md,
      borderRadius: Radius.lg,
    },
    recipeTitle: {
      color: theme.accent,
      fontWeight: '900',
    },
    recipe: {
      marginTop: Spacing.sm,
      color: theme.text,
      fontSize: 20,
      fontWeight: '800',
    },
    reason: {
      marginTop: Spacing.sm,
      color: theme.textMuted,
      fontSize: 14,
      lineHeight: 20,
    },
  });
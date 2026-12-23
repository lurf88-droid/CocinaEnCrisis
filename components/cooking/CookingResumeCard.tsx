import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppCard } from '@/components/ui/AppCard';
import { AppText } from '@/components/ui/AppText';
import { AppButton } from '@/components/ui/AppButton';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  receta: string;
  paso: number;
  total: number;
  tituloPaso: string;
  onContinuar: () => void;
};

export function CookingResumeCard({
  receta,
  paso,
  total,
  tituloPaso,
  onContinuar,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const progreso = total > 0 ? Math.round(((paso + 1) / total) * 100) : 0;

  return (
    <AppCard style={styles.card}>
      <AppText style={styles.badge}>🔥 Cocina pendiente</AppText>
      <AppText style={styles.title}>{receta}</AppText>
      <AppText style={styles.text}>Chef Luna recuerda dónde te quedaste.</AppText>

      <View style={styles.progressBox}>
        <AppText style={styles.step}>Paso {paso + 1} de {total}</AppText>
        <AppText style={styles.stepTitle}>{tituloPaso}</AppText>

        <View style={styles.barBackground}>
          <View style={[styles.barFill, { width: `${progreso}%` }]} />
        </View>

        <AppText style={styles.percent}>{progreso}% completado</AppText>
      </View>

      <AppButton onPress={onContinuar}>🔥 Continuar cocinando</AppButton>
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
    badge: {
      color: theme.accent,
      fontWeight: '900',
      fontSize: 15,
    },
    title: {
      marginTop: Spacing.md,
      color: theme.text,
      fontSize: 24,
      fontWeight: '900',
    },
    text: {
      marginTop: Spacing.sm,
      color: theme.textMuted,
    },
    progressBox: {
      marginTop: Spacing.lg,
      padding: Spacing.md,
      borderRadius: Radius.lg,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    step: {
      color: theme.accent,
      fontWeight: '900',
    },
    stepTitle: {
      marginTop: 6,
      color: theme.text,
      fontSize: 18,
      fontWeight: '800',
    },
    barBackground: {
      marginTop: Spacing.md,
      height: 10,
      borderRadius: 20,
      backgroundColor: theme.divider,
      overflow: 'hidden',
    },
    barFill: {
      height: '100%',
      backgroundColor: theme.accent,
    },
    percent: {
      marginTop: 8,
      color: theme.textMuted,
      fontWeight: '800',
    },
  });
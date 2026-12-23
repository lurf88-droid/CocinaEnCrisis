import { useMemo } from 'react';
import { StyleSheet } from 'react-native';

import { AppCard } from '@/components/ui/AppCard';
import { AppText } from '@/components/ui/AppText';
import { useTheme } from '@/context/ThemeContext';
import { Spacing } from '@/constants/theme';

type Props = {
  nombre?: string;
  mensaje?: string;
};

export function ChefWelcomeCard({ mensaje, nombre }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const nombreLimpio = (nombre ?? '').trim();
  const saludo = nombreLimpio ? `Hola ${nombreLimpio} 👋` : 'Hola 👋';

  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>👨‍🍳 Chef Luna</AppText>

      <AppText style={styles.message}>{saludo}</AppText>

      <AppText style={styles.text}>
        {mensaje ??
          'Ya revisé tu cocina. Vamos a encontrar algo delicioso con lo que tienes.'}
      </AppText>
    </AppCard>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderColor: theme.accent,
      marginBottom: Spacing.lg,
    },
    title: {
      fontSize: 24,
      fontWeight: '900',
      color: theme.accent,
    },
    message: {
      marginTop: Spacing.md,
      fontSize: 20,
      fontWeight: '900',
      color: theme.text,
    },
    text: {
      marginTop: Spacing.sm,
      color: theme.textMuted,
      lineHeight: 24,
    },
  });